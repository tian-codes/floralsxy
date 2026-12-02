"use client";

import { useEffect, useRef } from "react";

// A flower that follows the mouse, in the current accent colour.
// Moves by setting styles directly, so React doesn't re-render on every mouse move.
export default function Cursor() {
  const outerRef = useRef<HTMLDivElement>(null);
  const blobRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const outer = outerRef.current!;
    const blob = blobRef.current!;
    const root = document.documentElement;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      outer.style.opacity = "1";
      outer.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      // Grow over things you can click.
      const clickable = (e.target as Element).closest("a, button");
      blob.style.scale = clickable ? "1.25" : "1";
    };
    const onLeave = () => {
      outer.style.opacity = "0";
    };

    window.addEventListener("pointermove", onMove);
    root.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      root.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={outerRef}
      aria-hidden
      className="pointer-events-none fixed top-0 left-0 z-[100] opacity-0 pointer-coarse:hidden"
    >
      {/* The flower PNG is used as a mask, so its shape is filled with the accent colour. */}
      <div
        ref={blobRef}
        style={{ maskImage: 'url("/works/cursor%20flower.png")' }}
        className="cursor-flower -mt-3 -ml-[11px] h-6 w-[22px] bg-accent transition-[background-color,scale] duration-300"
      />
    </div>
  );
}
