"use client";

import * as React from "react";
import { useActionState } from "react";
import {
  AtSign,
  Check,
  FileText,
  ImageIcon,
  Loader2,
  MapPin,
  Plus,
  Save,
  Trash2,
  Upload,
} from "lucide-react";
import { toast } from "sonner";
import { updateSettingsAction } from "@/actions/settings";
import type { Settings } from "@/lib/settings";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type Result = { ok?: boolean; error?: string; fieldErrors?: Record<string, string> };

function Section({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <section className="grid gap-5 rounded-xl border border-border bg-card p-5 md:grid-cols-[220px_1fr]">
      <div>
        <h2 className="text-sm font-semibold tracking-tight">{title}</h2>
        <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">{description}</p>
      </div>
      <div className="min-w-0 space-y-4">{children}</div>
    </section>
  );
}

export function SettingsForm({ settings }: { settings: Settings }) {
  const [state, formAction, pending] = useActionState<Result, FormData>(
    (_previousState, formData) => updateSettingsAction(formData),
    {},
  );
  const [socials, setSocials] = React.useState(
    settings.socials.length ? settings.socials : [{ label: "", href: "" }],
  );
  const [certifications, setCertifications] = React.useState(
    settings.certifications.length
      ? settings.certifications
      : [{ name: "", issuer: "", year: "" }],
  );
  const [avatar, setAvatar] = React.useState(settings.avatarUrl);
  const [heroPortraitUrl, setHeroPortraitUrl] = React.useState(settings.heroPortraitUrl);
  const [heroBustUrl, setHeroBustUrl] = React.useState(settings.heroBustUrl);
  const [uploadingAvatar, setUploadingAvatar] = React.useState(false);
  const avatarInputRef = React.useRef<HTMLInputElement>(null);
  const [uploadingHero, setUploadingHero] = React.useState(false);
  const heroInputRef = React.useRef<HTMLInputElement>(null);
  const [uploadingHeroBust, setUploadingHeroBust] = React.useState(false);
  const heroBustInputRef = React.useRef<HTMLInputElement>(null);
  const [resumeUrl, setResumeUrl] = React.useState(settings.resumeUrl);
  const [uploadingResume, setUploadingResume] = React.useState(false);
  const resumeInputRef = React.useRef<HTMLInputElement>(null);
  const [seoTitle, setSeoTitle] = React.useState(settings.seoTitle);
  const [seoDesc, setSeoDesc] = React.useState(settings.seoDescription);
  const lastState = React.useRef(state);

  async function uploadResume(file: File) {
    const isPdf = file.type === "application/pdf" || /\.pdf$/i.test(file.name);
    if (!isPdf) {
      toast.error("Choose a PDF file.");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      toast.error("The résumé must be 10 MB or smaller.");
      return;
    }

    setUploadingResume(true);
    const form = new FormData();
    form.append("file", file);
    form.append("purpose", "resume");

    try {
      const response = await fetch("/api/upload", { method: "POST", body: form });
      const data = await response.json();
      if (!response.ok) {
        toast.error(data.error || "Could not upload the résumé.");
        return;
      }
      setResumeUrl(data.url ?? "");
      toast.success("Résumé uploaded. Save settings to apply it.");
    } catch {
      toast.error("Network error while uploading the résumé.");
    } finally {
      setUploadingResume(false);
    }
  }

  function validateImage(file: File) {
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      toast.error("Choose a JPG, PNG or WebP image.");
      return false;
    }
    if (file.size > 4 * 1024 * 1024) {
      toast.error("Images must be 4 MB or smaller.");
      return false;
    }
    return true;
  }

  // Profile picture only. Stored as-is; does NOT touch the hero section.
  async function uploadAvatar(file: File) {
    if (!validateImage(file)) return;
    setUploadingAvatar(true);
    const form = new FormData();
    form.append("file", file);
    form.append("purpose", "avatar");
    try {
      const response = await fetch("/api/upload", { method: "POST", body: form });
      const data = await response.json();
      if (!response.ok) {
        toast.error(data.error || "Could not upload the profile picture.");
        return;
      }
      if (data.avatarUrl || data.url) setAvatar(data.avatarUrl ?? data.url);
      toast.success("Profile picture uploaded. Save settings to apply.");
    } catch {
      toast.error("Network error while uploading the profile picture.");
    } finally {
      setUploadingAvatar(false);
    }
  }

  // Hero section only. The photo is saved exactly as uploaded; the admin has
  // already erased the background. No automatic background removal.
  async function uploadHero(file: File) {
    if (!validateImage(file)) return;
    setUploadingHero(true);
    const form = new FormData();
    form.append("file", file);
    form.append("purpose", "hero");
    try {
      const response = await fetch("/api/upload", { method: "POST", body: form });
      const data = await response.json();
      if (!response.ok) {
        toast.error(data.error || "Could not upload the hero photo.");
        return;
      }
      if (data.heroPortraitUrl || data.url) setHeroPortraitUrl(data.heroPortraitUrl ?? data.url);
      toast.success("Hero photo uploaded. Save settings to apply.");
    } catch {
      toast.error("Network error while uploading the hero photo.");
    } finally {
      setUploadingHero(false);
    }
  }

  // Mobile hero bust only. Stored as-is; does NOT touch the desktop hero photo.
  async function uploadHeroBust(file: File) {
    if (!validateImage(file)) return;
    setUploadingHeroBust(true);
    const form = new FormData();
    form.append("file", file);
    form.append("purpose", "heroBust");
    try {
      const response = await fetch("/api/upload", { method: "POST", body: form });
      const data = await response.json();
      if (!response.ok) {
        toast.error(data.error || "Could not upload the mobile hero bust.");
        return;
      }
      if (data.heroBustUrl || data.url) setHeroBustUrl(data.heroBustUrl ?? data.url);
      toast.success("Mobile hero bust uploaded. Save settings to apply.");
    } catch {
      toast.error("Network error while uploading the mobile hero bust.");
    } finally {
      setUploadingHeroBust(false);
    }
  }

  React.useEffect(() => {
    if (state === lastState.current) return;
    lastState.current = state;
    if (state.ok) toast.success("Settings saved");
    if (state.error) toast.error(state.error);
  }, [state]);

  return (
    <form action={formAction} className="space-y-4">
      <input type="hidden" name="heroPortraitUrl" value={heroPortraitUrl} />
      <input type="hidden" name="heroBustUrl" value={heroBustUrl} />
      {state.error && (
        <div className="rounded-xl border border-destructive/25 bg-destructive/5 px-4 py-2.5 text-xs text-destructive">
          {state.error}
        </div>
      )}

      <Section
        title="Identity"
        description="The words that greet people on the landing page and about page."
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor="fullName">Full name</Label>
            <Input id="fullName" name="fullName" defaultValue={settings.fullName} required />
            {state.fieldErrors?.fullName && <p className="text-[10px] text-destructive">{state.fieldErrors.fullName}</p>}
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="title">Title / role</Label>
            <Input id="title" name="title" defaultValue={settings.title} required />
          </div>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="tagline">Tagline</Label>
          <Textarea id="tagline" name="tagline" defaultValue={settings.tagline} className="min-h-16" />
          <p className="text-[10px] text-muted-foreground">Shown under your name on the home page.</p>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="bio">Bio</Label>
          <Textarea id="bio" name="bio" defaultValue={settings.bio} className="min-h-28" />
          <p className="text-[10px] text-muted-foreground">Two or three sentences. The longer story lives on the About page.</p>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="heroNote">Currently note</Label>
          <Input id="heroNote" name="heroNote" defaultValue={settings.heroNote} placeholder="Currently building…" />
        </div>
      </Section>

      <Section
        title="Contact details"
        description="How people reach you and where you're based."
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor="email">Email</Label>
            <div className="relative">
              <AtSign className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
              <Input id="email" name="email" type="email" defaultValue={settings.email} className="pl-9" />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="phone">Phone</Label>
            <Input id="phone" name="phone" defaultValue={settings.phone} />
          </div>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="location">Location</Label>
          <div className="relative">
            <MapPin className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
            <Input id="location" name="location" defaultValue={settings.location} className="pl-9" />
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor="education">Education</Label>
            <Input
              id="education"
              name="education"
              defaultValue={settings.education}
              placeholder="BSc.CSIT, Tribhuvan University"
            />
            <p className="text-[10px] text-muted-foreground">Shown on the home page and About page.</p>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="hometown">Hometown</Label>
            <Input
              id="hometown"
              name="hometown"
              defaultValue={settings.hometown}
              placeholder="Madi, Sankhuwasabha"
            />
            <p className="text-[10px] text-muted-foreground">A shorter place label for cards and captions.</p>
          </div>
        </div>
      </Section>

      <Section
        title="Images & files"
        description="Profile picture, desktop hero photo and optional mobile hero bust are separate uploads. None remove the background automatically — erase it yourself for hero images."
      >
        <div className="space-y-1.5">
          <Label htmlFor="avatarUrl">Profile picture</Label>
          <div className="flex flex-col gap-2 sm:flex-row">
            <Input
              id="avatarUrl"
              name="avatarUrl"
              value={avatar}
              onChange={(event) => setAvatar(event.target.value)}
              placeholder="/images/avatar.jpeg"
            />
            <Button
              type="button"
              variant="outline"
              className="shrink-0 rounded-full"
              onClick={() => avatarInputRef.current?.click()}
              disabled={uploadingAvatar}
            >
              {uploadingAvatar ? (
                <Loader2 className="size-3.5 animate-spin" />
              ) : (
                <Upload className="size-3.5" />
              )}
              {uploadingAvatar ? "Uploading…" : "Upload profile picture"}
            </Button>
            <input
              ref={avatarInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="sr-only"
              onChange={(event) => {
                const file = event.target.files?.[0];
                event.target.value = "";
                if (file) void uploadAvatar(file);
              }}
            />
          </div>
          <p className="text-[10px] text-muted-foreground">
            JPG, PNG or WebP up to 4 MB. Stored as-is; does not change the hero section.
          </p>
          <div className="flex items-center gap-3 pt-1">
            <div className="size-11 overflow-hidden rounded-full border border-border bg-muted">
              {avatar ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={avatar} alt="Avatar preview" className="size-full object-cover" />
              ) : (
                <span className="flex size-full items-center justify-center text-muted-foreground">
                  <ImageIcon className="size-4" />
                </span>
              )}
            </div>
            <div className="relative h-16 w-14 overflow-hidden rounded-md border border-border bg-muted/50">
              {heroPortraitUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={heroPortraitUrl}
                  alt="Hero photo preview"
                  className="size-full object-contain"
                />
              ) : (
                <span className="flex size-full items-center justify-center text-muted-foreground">
                  <ImageIcon className="size-4" />
                </span>
              )}
            </div>
            <p className="text-[10px] leading-relaxed text-muted-foreground">
              Hero photo preview — no frame.
            </p>
          </div>
        </div>

        <div className="space-y-1.5">
          <Label>Hero section photo</Label>
          <div className="flex flex-col gap-2 sm:flex-row">
            <Button
              type="button"
              variant="outline"
              className="shrink-0 rounded-full"
              onClick={() => heroInputRef.current?.click()}
              disabled={uploadingHero}
            >
              {uploadingHero ? (
                <Loader2 className="size-3.5 animate-spin" />
              ) : (
                <Upload className="size-3.5" />
              )}
              {uploadingHero ? "Uploading…" : "Upload hero photo"}
            </Button>
            <input
              ref={heroInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="sr-only"
              onChange={(event) => {
                const file = event.target.files?.[0];
                event.target.value = "";
                if (file) void uploadHero(file);
              }}
            />
          </div>
          <p className="text-[10px] text-muted-foreground">
            Separate from your profile picture. Upload a JPG, PNG or WebP (≤4 MB){" "}
            <strong>with the background already erased</strong>; it is saved exactly as-is — no
            automatic background removal. Saved as the hero portrait.
          </p>
        </div>

        <div className="space-y-1.5">
          <Label>Mobile hero bust (optional)</Label>
          <div className="flex flex-col gap-2 sm:flex-row">
            <Button
              type="button"
              variant="outline"
              className="shrink-0 rounded-full"
              onClick={() => heroBustInputRef.current?.click()}
              disabled={uploadingHeroBust}
            >
              {uploadingHeroBust ? (
                <Loader2 className="size-3.5 animate-spin" />
              ) : (
                <Upload className="size-3.5" />
              )}
              {uploadingHeroBust ? "Uploading…" : "Upload mobile bust"}
            </Button>
            <input
              ref={heroBustInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="sr-only"
              onChange={(event) => {
                const file = event.target.files?.[0];
                event.target.value = "";
                if (file) void uploadHeroBust(file);
              }}
            />
          </div>
          <p className="text-[10px] text-muted-foreground">
            Separate from the desktop hero photo. Upload a head-and-shoulders crop (≤4 MB){" "}
            <strong>with the background already erased</strong>; saved as-is and used only on
            screens below 1280px. Leave empty to keep the current bust.
          </p>
          {heroBustUrl ? (
            <div className="flex items-center gap-3 pt-1">
              <div className="relative h-16 w-14 overflow-hidden rounded-md border border-border bg-muted/50">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={heroBustUrl} alt="Mobile hero bust preview" className="size-full object-contain" />
              </div>
              <p className="text-[10px] leading-relaxed text-muted-foreground">
                Mobile bust preview — no frame.
              </p>
            </div>
          ) : null}
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="resumeUrl">Résumé</Label>
          <div className="flex flex-col gap-2 sm:flex-row">
            <Input
              id="resumeUrl"
              name="resumeUrl"
              value={resumeUrl}
              onChange={(event) => setResumeUrl(event.target.value)}
              placeholder="/uploads/resume.pdf"
            />
            <Button
              type="button"
              variant="outline"
              className="shrink-0 rounded-full"
              onClick={() => resumeInputRef.current?.click()}
              disabled={uploadingResume}
            >
              {uploadingResume ? (
                <Loader2 className="size-3.5 animate-spin" />
              ) : (
                <Upload className="size-3.5" />
              )}
              {uploadingResume ? "Uploading…" : "Upload PDF"}
            </Button>
            <input
              ref={resumeInputRef}
              type="file"
              accept="application/pdf,.pdf"
              className="sr-only"
              onChange={(event) => {
                const file = event.target.files?.[0];
                event.target.value = "";
                if (file) void uploadResume(file);
              }}
            />
          </div>
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[10px] text-muted-foreground">
            <span>PDF up to 10 MB. Uploading replaces the current file when you save.</span>
            {resumeUrl && (
              <a
                href={resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-brand hover:underline"
              >
                <FileText className="size-3" /> Preview current résumé
              </a>
            )}
          </p>
        </div>
      </Section>

      <Section
        title="Social links"
        description="Labels like GitHub, LinkedIn, X / Twitter or Dribbble get the matching icon."
      >
        <div className="space-y-2">
          {socials.map((social, index) => (
            <div key={index} className="flex gap-2">
              <Input
                name={`socialLabel-${index}`}
                value={social.label}
                onChange={(event) =>
                  setSocials((current) =>
                    current.map((item, i) =>
                      i === index ? { ...item, label: event.target.value } : item,
                    ),
                  )
                }
                placeholder="GitHub"
                className="w-32 shrink-0"
                aria-label={`Social label ${index + 1}`}
              />
              <Input
                name={`socialHref-${index}`}
                value={social.href}
                onChange={(event) =>
                  setSocials((current) =>
                    current.map((item, i) =>
                      i === index ? { ...item, href: event.target.value } : item,
                    ),
                  )
                }
                placeholder="https://github.com/you"
                aria-label={`Social URL ${index + 1}`}
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="shrink-0 text-aqua-foreground"
                onClick={() => setSocials((current) => current.filter((_, i) => i !== index))}
                aria-label="Remove social link"
              >
                <Trash2 className="size-3.5" />
              </Button>
            </div>
          ))}
          {socials.length < 8 && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="rounded-full text-[11px] text-aqua-foreground"
              onClick={() => setSocials((current) => [...current, { label: "", href: "" }])}
            >
              <Plus className="size-3" /> Add another
            </Button>
          )}
        </div>
      </Section>

      <Section
        title="Certifications"
        description="Shown on the About page. Only complete entries are published; leave empty to hide the section."
      >
        <div className="space-y-2">
          {certifications.map((cert, index) => (
            <div key={index} className="grid gap-2 sm:grid-cols-[1.3fr_1fr_5rem_auto]">
              <Input
                name={`certName-${index}`}
                value={cert.name}
                onChange={(event) =>
                  setCertifications((current) =>
                    current.map((item, i) =>
                      i === index ? { ...item, name: event.target.value } : item,
                    ),
                  )
                }
                placeholder="Certificate name"
                aria-label={`Certification name ${index + 1}`}
              />
              <Input
                name={`certIssuer-${index}`}
                value={cert.issuer}
                onChange={(event) =>
                  setCertifications((current) =>
                    current.map((item, i) =>
                      i === index ? { ...item, issuer: event.target.value } : item,
                    ),
                  )
                }
                placeholder="Issuer"
                aria-label={`Certification issuer ${index + 1}`}
              />
              <Input
                name={`certYear-${index}`}
                value={cert.year}
                onChange={(event) =>
                  setCertifications((current) =>
                    current.map((item, i) =>
                      i === index ? { ...item, year: event.target.value } : item,
                    ),
                  )
                }
                placeholder="Year"
                aria-label={`Certification year ${index + 1}`}
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="shrink-0 text-aqua-foreground"
                onClick={() =>
                  setCertifications((current) => current.filter((_, i) => i !== index))
                }
                aria-label="Remove certification"
              >
                <Trash2 className="size-3.5" />
              </Button>
            </div>
          ))}
          {certifications.length < 12 && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="rounded-full text-[11px] text-aqua-foreground"
              onClick={() =>
                setCertifications((current) => [...current, { name: "", issuer: "", year: "" }])
              }
            >
              <Plus className="size-3" /> Add certification
            </Button>
          )}
        </div>
      </Section>

      <Section
        title="SEO defaults"
        description="Used for the site-wide title, description and social previews."
      >
        <div className="space-y-1.5">
          <Label htmlFor="seoTitle">Default title</Label>
          <Input
            id="seoTitle"
            name="seoTitle"
            defaultValue={settings.seoTitle}
            maxLength={70}
            onChange={(event) => setSeoTitle(event.target.value)}
          />
          <p className="text-right font-mono text-[9px] text-muted-foreground">{seoTitle.length}/70</p>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="seoDescription">Default meta description</Label>
          <Textarea
            id="seoDescription"
            name="seoDescription"
            defaultValue={settings.seoDescription}
            maxLength={180}
            className="min-h-20"
            onChange={(event) => setSeoDesc(event.target.value)}
          />
          <p className="text-right font-mono text-[9px] text-muted-foreground">{seoDesc.length}/180</p>
        </div>
      </Section>

      <div className="flex items-center justify-end gap-2 rounded-xl border border-border bg-card p-3">
        {state.ok && (
          <span className="mr-auto inline-flex items-center gap-1.5 text-[11px] text-emerald-600 dark:text-emerald-400">
            <Check className="size-3.5" /> Saved
          </span>
        )}
        <Button type="submit" className="rounded-full" disabled={pending}>
          {pending ? <Loader2 className="size-4 animate-spin" /> : <Save className="size-4" />}
          {pending ? "Saving…" : "Save settings"}
        </Button>
      </div>
    </form>
  );
}
