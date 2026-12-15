"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  Camera,
  ChevronDown,
  Command,
  Gamepad2,
  Menu,
  Music,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { navMenu, type NavGroup } from "@/lib/content";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export function Logo({ className, name = "Kushal Dahal" }: { className?: string; name?: string }) {
  const parts = name.trim().split(/\s+/);
  const first = parts[0] ?? name;
  const last = parts.slice(1).join(" ");
  return (
    <Link href="/" className={cn("group flex items-center gap-2.5", className)} aria-label="Home">
      <span className="logo-mark relative flex size-8 items-center justify-center rounded-full transition-transform duration-500 group-hover:scale-105">
        <span aria-hidden="true" className="logo-mark-text text-[11px] font-bold leading-none tracking-[-0.04em]">
          KD
        </span>
      </span>
      <span className="text-sm font-semibold tracking-tight">
        {first.toLowerCase()}
        {last && <span className="text-muted-foreground">.{last.toLowerCase()}</span>}
      </span>
    </Link>
  );
}

const exploreIcons: Record<string, LucideIcon> = {
  "/interests": Sparkles,
  "/music": Music,
  "/photos": Camera,
  "/play": Gamepad2,
};

function isActivePath(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

function NavDropdown({ item, pathname }: { item: NavGroup; pathname: string }) {
  const [open, setOpen] = React.useState(false);
  const panelId = React.useId();
  const containerRef = React.useRef<HTMLDivElement>(null);
  const triggerRef = React.useRef<HTMLButtonElement>(null);
  const skipNextFocusOpen = React.useRef(false);
  const openedBy = React.useRef<"hover" | "focus" | "click">("click");
  const closeTimer = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const reduce = useReducedMotion();
  const active = item.children.some((child) => isActivePath(pathname, child.href));

  function clearCloseTimer() {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  }

  function openMenu() {
    if (skipNextFocusOpen.current) {
      skipNextFocusOpen.current = false;
      return;
    }
    clearCloseTimer();
    setOpen(true);
  }

  function closeMenuSoon() {
    const activeElement = document.activeElement;
    if (activeElement && activeElement !== triggerRef.current && containerRef.current?.contains(activeElement)) {
      return;
    }
    clearCloseTimer();
    closeTimer.current = setTimeout(() => setOpen(false), 140);
  }

  function onTriggerClick(event: React.MouseEvent<HTMLButtonElement>) {
    const keyboardActivated = event.detail === 0;

    if (!open) {
      openedBy.current = "click";
      skipNextFocusOpen.current = false;
      setOpen(true);
      return;
    }

    // A pointer click that directly follows a hover/focus open is the same
    // gesture, so keep the menu open instead of toggling it shut.
    if (!keyboardActivated && openedBy.current !== "click") {
      openedBy.current = "click";
      return;
    }

    openedBy.current = "click";
    setOpen(false);
  }

  React.useEffect(() => {
    return () => {
      if (closeTimer.current) clearTimeout(closeTimer.current);
    };
  }, []);

  React.useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.stopPropagation();
      skipNextFocusOpen.current = true;
      setOpen(false);
      triggerRef.current?.focus({ preventScroll: true });
      requestAnimationFrame(() => {
        skipNextFocusOpen.current = false;
      });
    };
    const onPointerDown = (event: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return (
    <div
      ref={containerRef}
      className="relative"
      onMouseEnter={() => {
        if (!open) openedBy.current = "hover";
        openMenu();
      }}
      onMouseLeave={closeMenuSoon}
      onFocus={() => {
        if (!open) openedBy.current = "focus";
        openMenu();
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        onClick={onTriggerClick}
        className={cn(
          "relative inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors",
          active || open ? "text-foreground" : "text-muted-foreground hover:text-foreground",
          open && !active && "bg-muted",
        )}
      >
        {active && (
          <motion.span
            layoutId="nav-active"
            className="absolute inset-0 rounded-full bg-muted"
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
          />
        )}
        <span className="relative">{item.label}</span>
        <ChevronDown
          className={cn(
            "relative size-3.5 text-muted-foreground transition-transform duration-300",
            open && "rotate-180",
          )}
          aria-hidden
        />
      </button>

      {open && (
        <motion.div
          id={panelId}
          initial={{ opacity: 0, y: reduce ? 0 : 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="absolute left-1/2 top-full z-50 w-[17.5rem] -translate-x-1/2 pt-3"
        >
          <div className="overflow-hidden rounded-2xl border border-border bg-card p-1.5 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.5)]">
            {item.children.map((child) => {
              const Icon = exploreIcons[child.href] ?? Sparkles;
              const childActive = isActivePath(pathname, child.href);

              return (
                <Link
                  key={child.href}
                  href={child.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "group flex items-center gap-3 rounded-xl px-2.5 py-2.5 transition-colors hover:bg-muted",
                    childActive && "bg-muted/70",
                  )}
                >
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-brand/10 text-brand ring-1 ring-brand/15">
                    <Icon className="size-4" aria-hidden />
                  </span>
                  <span className="min-w-0">
                    <span
                      className={cn(
                        "block text-[13px] font-medium",
                        childActive ? "text-brand" : "text-foreground",
                      )}
                    >
                      {child.label}
                    </span>
                    <span className="block truncate text-[11px] text-muted-foreground">
                      {child.description}
                    </span>
                  </span>
                </Link>
              );
            })}
          </div>
        </motion.div>
      )}
    </div>
  );
}

export function Navbar({ location, name }: { location?: string; name?: string }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-3 sm:pt-5">
      <nav
        className={cn(
          "flex w-full max-w-5xl items-center justify-between gap-2 rounded-full border px-3 py-2 transition-all duration-500 sm:px-4",
          scrolled
            ? "glass border-border shadow-[0_8px_40px_-24px_rgba(0,0,0,0.45)]"
            : "border-transparent bg-transparent",
        )}
        aria-label="Main navigation"
      >
        <Logo className="pl-1" name={name} />

        <div className="hidden items-center gap-0.5 lg:flex">
          {navMenu.map((item) => {
            if ("children" in item) {
              return <NavDropdown key={item.label} item={item} pathname={pathname} />;
            }

            const active = isActivePath(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors",
                  active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {active && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 rounded-full bg-muted"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative">{item.label}</span>
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-1">
          <ThemeToggle />
          <Button asChild size="sm" className="ml-1 hidden rounded-full sm:inline-flex bg-aqua text-aqua-foreground hover:bg-aqua/90">
            <Link href="/contact">
              Say hello <ArrowUpRight className="size-3.5" />
            </Link>
          </Button>

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon-sm" className="rounded-full lg:hidden" aria-label="Open menu">
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="flex flex-col">
              <SheetHeader>
                <SheetTitle className="font-serif text-2xl font-normal">Menu</SheetTitle>
              </SheetHeader>
              <div className="mt-4 flex flex-col">
                {navMenu.map((item, i) => {
                  const number = String(i + 1).padStart(2, "0");

                  if ("children" in item) {
                    return (
                      <div key={item.label} className="border-b border-border/70 py-4">
                        <div className="flex items-center justify-between">
                          <span className="text-2xl font-medium tracking-tight">{item.label}</span>
                          <span className="font-mono text-[10px] text-muted-foreground">{number}</span>
                        </div>
                        <div className="mt-3 grid grid-cols-2 gap-2">
                          {item.children.map((child) => {
                            const Icon = exploreIcons[child.href] ?? Sparkles;
                            const childActive = isActivePath(pathname, child.href);

                            return (
                              <SheetClose asChild key={child.href}>
                                <Link
                                  href={child.href}
                                  className={cn(
                                    "flex items-center gap-2 rounded-xl border border-border/70 px-3 py-2.5 text-sm transition-colors",
                                    childActive
                                      ? "border-brand/30 bg-brand/10 text-brand"
                                      : "text-foreground/80 hover:border-aqua/40 hover:text-foreground",
                                  )}
                                >
                                  <Icon className="size-4 shrink-0 text-brand" aria-hidden />
                                  {child.label}
                                </Link>
                              </SheetClose>
                            );
                          })}
                        </div>
                      </div>
                    );
                  }

                  return (
                    <SheetClose asChild key={item.href}>
                      <Link
                        href={item.href}
                        className={cn(
                          "group flex items-center justify-between border-b border-border/70 py-4 text-2xl font-medium tracking-tight transition-colors",
                          isActivePath(pathname, item.href) ? "text-brand" : "text-foreground",
                        )}
                      >
                        <span>{item.label}</span>
                        <span className="flex items-center gap-2 font-mono text-[10px] text-muted-foreground">
                          {number}
                          <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </Link>
                    </SheetClose>
                  );
                })}
              </div>
              <div className="mt-auto space-y-4 pt-8">
                <SheetClose asChild>
                  <Button asChild className="w-full rounded-full">
                    <Link href="/contact">Get in touch</Link>
                  </Button>
                </SheetClose>
                <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <Command className="size-3" /> {location || "Nepal"}
                  </span>
                  <ThemeToggle />
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}
