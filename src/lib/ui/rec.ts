"use client";

import { useEffect } from "react";

const KEY = "lawlo.rec";

/**
 * Recording helper for demo videos. Open any page with `?rec=1` and every tap
 * leaves a short mangga ring where the finger landed, so viewers can follow
 * the flow. `?rec=0` turns it off. Lives only in this browser tab's session;
 * nothing is sent anywhere.
 */
export function useTapMarks() {
  useEffect(() => {
    let on = false;
    try {
      const flag = new URLSearchParams(window.location.search).get("rec");
      if (flag === "1") window.sessionStorage.setItem(KEY, "1");
      if (flag === "0") window.sessionStorage.removeItem(KEY);
      on = window.sessionStorage.getItem(KEY) === "1";
    } catch {
      on = false;
    }
    if (!on) return;
    const mark = (event: PointerEvent) => {
      const dot = document.createElement("div");
      dot.className = "rec-dot";
      dot.style.left = `${event.clientX}px`;
      dot.style.top = `${event.clientY}px`;
      document.body.appendChild(dot);
      window.setTimeout(() => dot.remove(), 600);
    };
    window.addEventListener("pointerdown", mark, { passive: true });
    return () => window.removeEventListener("pointerdown", mark);
  }, []);
}
