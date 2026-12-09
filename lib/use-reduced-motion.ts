"use client";

import * as React from "react";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(callback: () => void) {
  const query = window.matchMedia(REDUCED_MOTION_QUERY);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

function getSnapshot() {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function getServerSnapshot() {
  return false;
}

/**
 * Hydration-safe replacement for Motion's `useReducedMotion`.
 *
 * Motion reads `matchMedia` during the first client render, so on a device
 * with reduced motion enabled the client can produce different markup than the
 * server and React throws hydration error #418. `useSyncExternalStore` uses the
 * server snapshot for the hydration render and only switches after mount.
 */
export function useReducedMotion() {
  return React.useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
