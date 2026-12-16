"use client";

import { cn } from "@/lib/utils";

export function CookieSettingsButton({ className }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event("kd-open-consent"))}
      className={cn(
        "text-left text-muted-foreground underline-offset-2 transition-colors hover:text-foreground hover:underline",
        className,
      )}
    >
      Cookie settings
    </button>
  );
}
