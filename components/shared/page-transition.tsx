"use client";

import { usePathname } from "next/navigation";

/**
 * Lightweight enter transition for public route changes. Deliberately avoids
 * the browser View Transitions API: React's <ViewTransition> and manual
 * document.startViewTransition() calls can collide with App Router navigations
 * and reject with TimeoutError when a route takes a moment to resolve.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div key={pathname} className="page-transition">
      {children}
    </div>
  );
}
