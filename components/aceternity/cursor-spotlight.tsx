"use client";

import * as React from "react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";

/**
 * Page-wide soft light that follows the pointer. Rendered as a fixed layer
 * behind the page content, so it shows through transparent sections on every
 * page. Disabled for reduced motion and touch input.
 */
export function CursorSpotlight({
  className,
  radius = 340,
}: {
  className?: string;
  radius?: number;
}) {
  const reduce = useReducedMotion();
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (reduce) return;

    const node = ref.current;
    if (!node) return;

    let frame = 0;
    let pointerX = 0;
    let pointerY = 0;
    let active = false;

    const apply = () => {
      frame = 0;
      if (!active) return;
      node.style.setProperty("--spotlight-x", `${pointerX}px`);
      node.style.setProperty("--spotlight-y", `${pointerY}px`);
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(apply);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      pointerX = event.clientX;
      pointerY = event.clientY;
      active = true;
      node.dataset.active = "true";
      schedule();
    };

    const onPointerOut = (event: PointerEvent) => {
      if (event.relatedTarget) return;
      active = false;
      node.dataset.active = "false";
    };

    const onBlur = () => {
      active = false;
      node.dataset.active = "false";
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerMove, { passive: true });
    window.addEventListener("pointerout", onPointerOut);
    window.addEventListener("blur", onBlur);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerMove);
      window.removeEventListener("pointerout", onPointerOut);
      window.removeEventListener("blur", onBlur);
    };
  }, [reduce]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-active="false"
      className={cn(
        "pointer-events-none fixed inset-0 -z-10 opacity-0 transition-opacity duration-500 ease-out data-[active=true]:opacity-100",
        className,
      )}
      style={{
        backgroundImage: `radial-gradient(circle ${Math.round(radius * 0.42)}px at var(--spotlight-x, 50%) var(--spotlight-y, 50%), color-mix(in oklab, var(--aqua) 22%, transparent) 0%, transparent 72%), radial-gradient(circle ${radius}px at var(--spotlight-x, 50%) var(--spotlight-y, 50%), color-mix(in oklab, var(--aqua) 11%, transparent) 0%, transparent 72%)`,
      }}
    />
  );
}
