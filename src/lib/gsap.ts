"use client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
}

export { gsap, ScrollTrigger, SplitText, useGSAP };

/** Animate the data-driven parts of a screen mock-up: bars grow, numbers count up, rows fade in. */
export function animateScreen(root: Element, tl: gsap.core.Timeline, at: gsap.Position = 0) {
  const q = gsap.utils.selector(root);
  tl.from(q("[data-row]"), { y: 10, opacity: 0, duration: 0.5, stagger: 0.04, ease: "power2.out" }, at);
  tl.from(q("[data-grow-x]"), { scaleX: 0, transformOrigin: "left center", duration: 1, stagger: 0.05, ease: "expo.out" }, at);
  tl.from(q("[data-grow-y]"), { scaleY: 0, transformOrigin: "center bottom", duration: 0.9, stagger: 0.025, ease: "expo.out" }, at);
  tl.from(q("[data-draw]"), { strokeDashoffset: 1, duration: 1.6, ease: "power2.inOut" }, at);
  q("[data-count]").forEach((el) => {
    const node = el as HTMLElement;
    const end = parseFloat(node.dataset.count || "0");
    const dec = parseInt(node.dataset.dec || "0", 10);
    const obj = { v: 0 };
    tl.to(obj, {
      v: end,
      duration: 1.4,
      ease: "power3.out",
      onUpdate: () => { node.textContent = obj.v.toLocaleString("en-IN", { minimumFractionDigits: dec, maximumFractionDigits: dec }); },
    }, at);
  });
  return tl;
}
