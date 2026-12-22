"use client";

import { useEffect } from "react";
import Lenis from "lenis";

export function HomeScroll() {
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let scroll: Lenis | undefined;
    function configure() {
      scroll?.destroy();
      scroll = preference.matches ? undefined : new Lenis({
        autoRaf: true,
        lerp: 0.13,
        anchors: true,
        allowNestedScroll: true,
        stopInertiaOnNavigate: true,
      });
    }
    configure();
    preference.addEventListener("change", configure);
    return () => {
      preference.removeEventListener("change", configure);
      scroll?.destroy();
    };
  }, []);
  return null;
}
