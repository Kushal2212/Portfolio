"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = React.useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  const isDark = mounted && resolvedTheme === "dark";

  return (
    <Button
      variant="ghost"
      size="icon-sm"
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={cn("theme-toggle rounded-full bg-transparent text-foreground hover:bg-muted hover:text-foreground", className)}
    >
      {mounted ? (
        isDark ? <Sun className="motion-arc-icon size-4" /> : <Moon className="motion-arc-icon size-4" />
      ) : (
        <span className="size-4" />
      )}
    </Button>
  );
}
