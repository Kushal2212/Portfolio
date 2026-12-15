"use client";

import { useEffect, useRef } from "react";
import { ViewTransition } from "react";
import { usePathname } from "next/navigation";

function activeTransition() {
  return Boolean((document as Document & { activeViewTransition?: unknown }).activeViewTransition);
}

/**
 * Wraps the public page content in a React view transition. Link navigations
 * are handled by React itself; browser back/forward is not, so this component
 * also starts a transition on `popstate`.
 *
 * The listener has to capture the outgoing page before the router commits the
 * new one, which is why it is registered from an effect inside the page tree
 * (child effects run before the router's effect) and why the transition
 * callback waits a couple of frames for the new content to render.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const current = useRef(pathname);

  useEffect(() => {
    current.current = pathname;
  }, [pathname]);

  useEffect(() => {
    if (typeof document === "undefined" || !("startViewTransition" in document)) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let first = 0;
    let second = 0;

    const onPopState = () => {
      if (reducedMotion.matches) return;
      if (activeTransition()) return;
      if (window.location.pathname === current.current) return;

      try {
        document.startViewTransition(
          () =>
            new Promise<void>((resolve) => {
              first = requestAnimationFrame(() => {
                second = requestAnimationFrame(() => resolve());
              });
            }),
        );
      } catch {
        // A transition is already running or the API is unavailable.
      }
    };

    window.addEventListener("popstate", onPopState);
    return () => {
      window.removeEventListener("popstate", onPopState);
      cancelAnimationFrame(first);
      cancelAnimationFrame(second);
    };
  }, []);

  return (
    <ViewTransition key={pathname} enter="page-enter" exit="page-exit" default="none">
      {children}
    </ViewTransition>
  );
}
