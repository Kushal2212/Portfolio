import { spawn } from "child_process";
import sharp from "sharp";

/**
 * The hero portrait is a background-removed cutout so it can sit directly on
 * the page with no card, frame or circle. The heavy lifting is done by the
 * locally installed `rembg` package, invoked as a short Python process.
 *
 * The subject is located on the full frame first, then the photo is cropped
 * tightly around them and segmented again. That second pass matters: rembg
 * scales its input to a fixed size, so a person who only fills a third of the
 * original frame gets a low-resolution mask (clipped face, haloed edges). On a
 * tight crop the same model resolves hair, ears and fingers cleanly.
 *
 * `isnet-general-use` is used rather than u2net because it keeps the face and
 * crossed arms intact and drops background furniture. It is ~180 MB and runs
 * comfortably on a small server; the larger BiRefNet models are not used
 * because their inference memory can exhaust a 7 GB machine.
 *
 * If Python/rembg is unavailable the caller falls back to the existing static
 * cutout instead of failing the upload. Set REMBG_PYTHON to point at a specific
 * interpreter, e.g. a virtualenv.
 */
const REMBG_SCRIPT = `
import io
import sys

import numpy as np
from PIL import Image, ImageFilter, ImageOps

try:
    from rembg import new_session, remove
except Exception as exc:
    print("rembg import failed: {}".format(exc), file=sys.stderr)
    raise SystemExit(2)

data = sys.stdin.buffer.read()
if not data:
    raise SystemExit(3)

try:
    image = ImageOps.exif_transpose(Image.open(io.BytesIO(data))).convert("RGB")
except Exception as exc:
    print("could not decode image: {}".format(exc), file=sys.stderr)
    raise SystemExit(4)

# rembg's models work at a fixed internal resolution; anything beyond ~1600px
# only costs memory without adding mask detail.
max_side = 1600
if max(image.size) > max_side:
    scale = max_side / max(image.size)
    image = image.resize(
        (max(1, round(image.width * scale)), max(1, round(image.height * scale))),
        Image.LANCZOS,
    )

def load_session():
    last = None
    for model in ("isnet-general-use", "u2net_human_seg", "u2net"):
        try:
            return new_session(model)
        except Exception as exc:  # model missing / download blocked
            last = exc
            print("rembg model {} unavailable: {}".format(model, exc), file=sys.stderr)
    raise last

session = load_session()

def segment(im):
    return remove(
        im,
        session=session,
        alpha_matting=False,
        # Keep the model's soft, anti-aliased alpha. rembg's post_process_mask
        # thresholds the mask to hard black/white, which produces stair-stepped
        # shoulders and crunchy hair; we clean the ramp ourselves below.
        post_process_mask=False,
        # Replace the old background colour that bleeds into semi-transparent
        # edge pixels, so no bamboo-coloured halo survives the cutout.
        decontaminate=True,
    )

# Pass 1: find the subject on the whole frame.
coarse = segment(image)
alpha = np.asarray(coarse.getchannel("A"))
rows, cols = np.where(alpha > 16)
if len(cols) == 0:
    print("no subject found", file=sys.stderr)
    raise SystemExit(5)

x0, x1 = int(cols.min()), int(cols.max()) + 1
y0, y1 = int(rows.min()), int(rows.max()) + 1
box_w, box_h = x1 - x0, y1 - y0

# Pass 2: re-segment a padded crop so the person fills the model input.
pad = int(round(max(box_w, box_h) * 0.1))
left = max(0, x0 - pad)
top = max(0, y0 - pad)
right = min(image.width, x1 + pad)
bottom = min(image.height, y1 + pad)
crop = image.crop((left, top, right, bottom))

if crop.width * crop.height < image.width * image.height * 0.92:
    fine = segment(crop)
else:
    fine = coarse.crop((left, top, right, bottom))

# The model emits a soft alpha ramp. Snap it to a confident silhouette
# (drops faint background haze, no stair-stepping) and re-anti-alias with a
# sub-pixel blur so hair and shoulders are crisp, not feathered.
raw = np.asarray(fine.getchannel("A"), dtype=np.float32)
hard = np.where(raw >= 128, 255, 0).astype(np.uint8)
a = np.asarray(Image.fromarray(hard, "L").filter(ImageFilter.GaussianBlur(0.6)), dtype=np.float32)
a[a < 8] = 0.0
a[a > 250] = 255.0

# The source photo is soft; a restrained unsharp pass recovers detail without
# the crunchy halos a stronger radius produces.
rgb = fine.convert("RGB").filter(ImageFilter.UnsharpMask(radius=1.1, percent=90, threshold=3))
out = rgb.convert("RGBA")
out.putalpha(Image.fromarray(a.astype(np.uint8), "L"))

buffer = io.BytesIO()
out.save(buffer, format="PNG")
sys.stdout.buffer.write(buffer.getvalue())
`;

const REMBG_TIMEOUT_MS = 60_000;

/** Runs rembg and returns a transparent PNG, or null when it is unavailable. */
function removeBackground(input: Buffer): Promise<Buffer | null> {
  return new Promise((resolve) => {
    const python = process.env.REMBG_PYTHON || "python3";
    const child = spawn(python, ["-c", REMBG_SCRIPT], {
      stdio: ["pipe", "pipe", "pipe"],
      env: {
        ...process.env,
        // Keep onnxruntime from grabbing every core; this runs beside Next.js.
        OMP_NUM_THREADS: process.env.REMBG_THREADS || "2",
      },
    });

    const chunks: Buffer[] = [];
    let stderr = "";
    let settled = false;

    const finish = (value: Buffer | null) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      resolve(value);
    };

    const timer = setTimeout(() => {
      child.kill("SIGKILL");
      console.error("Background removal timed out");
      finish(null);
    }, REMBG_TIMEOUT_MS);

    child.stdout.on("data", (chunk: Buffer) => chunks.push(chunk));
    child.stderr.on("data", (chunk: Buffer) => {
      if (stderr.length < 2000) stderr += chunk.toString();
    });
    child.on("error", (error) => {
      console.error("Background removal could not start", error);
      finish(null);
    });
    child.on("close", (code) => {
      if (code !== 0 || !chunks.length) {
        if (stderr) console.error("Background removal failed", stderr.slice(0, 500));
        finish(null);
        return;
      }
      finish(Buffer.concat(chunks));
    });

    child.stdin.on("error", () => {
      /* The process may exit before consuming all input; handled by close. */
    });
    child.stdin.end(input);
  });
}

export type HeroCutouts = {
  /** Full-body cutout for the desktop dial. */
  portrait: Buffer;
  /** Head-and-shoulders crop used above the badge on smaller screens. */
  bust: Buffer;
  width: number;
  height: number;
};

/** Width that keeps the desktop portrait sharp on 2x displays. */
const PORTRAIT_WIDTH = 720;

/**
 * Produces the frameless hero cutouts: a full portrait and a bust crop sized
 * like the original artwork. Both keep a transparent background and are
 * trimmed so the person fills the box.
 */
export async function createHeroCutouts(source: Buffer): Promise<HeroCutouts | null> {
  let prepared: Buffer;
  try {
    prepared = await sharp(source)
      .rotate()
      .resize({ width: 1600, height: 1600, fit: "inside", withoutEnlargement: true })
      .png()
      .toBuffer();
  } catch (error) {
    console.error("Could not prepare image for background removal", error);
    return null;
  }

  const removed = await removeBackground(prepared);
  if (!removed) return null;

  try {
    // Trim the transparent padding so the person fills the portrait box.
    const trimmed = await sharp(removed)
      .trim({ threshold: 10 })
      .png()
      .toBuffer({ resolveWithObject: true });

    const { width, height } = trimmed.info;
    if (!width || !height) return null;

    // Upscale once with a sharp kernel so Next.js serves the portrait without
    // stretching the native (often sub-1MP) cutout on retina screens.
    const base = await sharp(trimmed.data)
      .resize({ width: Math.max(width, PORTRAIT_WIDTH), kernel: "lanczos3" })
      .sharpen({ sigma: 0.5, m1: 0.6, m2: 0.4 })
      .png()
      .toBuffer({ resolveWithObject: true });

    const outWidth = base.info.width;
    const outHeight = base.info.height;

    const portrait = await sharp(base.data)
      .webp({ quality: 92, alphaQuality: 100, effort: 5 })
      .toBuffer();

    // Match the original bust ratio (537 × 470) so the hero CSS keeps working.
    const bustHeight = Math.max(1, Math.min(outHeight, Math.round((outWidth * 470) / 537)));
    const bust = await sharp(base.data)
      .extract({ left: 0, top: 0, width: outWidth, height: bustHeight })
      .webp({ quality: 92, alphaQuality: 100, effort: 5 })
      .toBuffer();

    return { portrait, bust, width: outWidth, height: outHeight };
  } catch (error) {
    console.error("Could not post-process the background-removed image", error);
    return null;
  }
}
