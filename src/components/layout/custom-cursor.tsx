"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useMediaQuery } from "@/lib/use-media-query";

const interactive = "a, button, summary, [role='button'], [data-cursor]";

export function CustomCursor() {
  const finePointer = useMediaQuery("(hover: hover) and (pointer: fine)");
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const ringRef = useRef<HTMLDivElement>(null);
  const enabled = finePointer && !reducedMotion;

  useEffect(() => {
    const ring = ringRef.current;
    if (!enabled || !ring) return;

    gsap.set(ring, { xPercent: -50, yPercent: -50, opacity: 0 });
    const moveX = gsap.quickTo(ring, "x", {
      duration: 0.45,
      ease: "power3.out",
    });
    const moveY = gsap.quickTo(ring, "y", {
      duration: 0.45,
      ease: "power3.out",
    });
    let visible = false;

    function onMove(event: PointerEvent) {
      if (!visible) {
        visible = true;
        gsap.set(ring, { x: event.clientX, y: event.clientY });
        gsap.to(ring, { opacity: 1, duration: 0.25 });
      }
      moveX(event.clientX);
      moveY(event.clientY);
    }

    function onOver(event: PointerEvent) {
      const target = event.target instanceof Element ? event.target : null;
      const active = Boolean(target?.closest(interactive));
      gsap.to(ring, {
        scale: active ? 2.2 : 1,
        duration: 0.35,
        ease: "power3.out",
        overwrite: "auto",
      });
    }

    function onLeave() {
      visible = false;
      gsap.to(ring, { opacity: 0, duration: 0.2 });
    }

    document.addEventListener("pointermove", onMove);
    document.addEventListener("pointerover", onOver);
    document.documentElement.addEventListener("pointerleave", onLeave);

    return () => {
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      gsap.killTweensOf(ring);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={ringRef}
      aria-hidden
      className="border-ivory/70 pointer-events-none fixed top-0 left-0 z-[70] size-8 rounded-full border mix-blend-difference"
    />
  );
}
