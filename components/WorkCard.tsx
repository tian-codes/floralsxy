"use client";

import Image from "next/image";
import { useEffect, useEffectEvent, useRef, useState } from "react";
import type { Work } from "@/content/works";
import { setAccent } from "@/lib/accent";

// closed -> opening -> open -> closing -> closed
type Phase = "closed" | "opening" | "open" | "closing";

const DURATION = 600; // ms, for the zoom and the flip
const MAX_SIZE = 560; // px, largest size of the opened card

type Geometry = {
  size: number; // side length of the opened card
  left: number; // opened card position (centred in the window)
  top: number;
  from: string; // transform that puts the opened card back over the grid card
};

export default function WorkCard({ work }: { work: Work }) {
  const cardRef = useRef<HTMLButtonElement>(null);
  const [phase, setPhase] = useState<Phase>("closed");
  const [geometry, setGeometry] = useState<Geometry | null>(null);

  // Measure where the grid card is now, relative to the centred opened card.
  function measure(): Geometry {
    const rect = cardRef.current!.getBoundingClientRect();
    const size = Math.min(window.innerWidth * 0.8, window.innerHeight * 0.8, MAX_SIZE);
    const left = (window.innerWidth - size) / 2;
    const top = (window.innerHeight - size) / 2;
    const scale = rect.width / size;
    const from = `translate(${rect.left - left}px, ${rect.top - top}px) scale(${scale})`;
    return { size, left, top, from };
  }

  function open() {
    setAccent(work.color);
    setGeometry(measure());
    setPhase("opening");
  }

  function close() {
    // Re-measure in case the page scrolled while the card was open.
    setGeometry(measure());
    setPhase("closing");
  }

  const onKey = useEffectEvent((e: KeyboardEvent) => {
    if (e.key === "Escape") close();
  });

  useEffect(() => {
    if (phase === "opening") {
      // Wait two frames so the browser draws the starting position before animating.
      let inner = 0;
      const outer = requestAnimationFrame(() => {
        inner = requestAnimationFrame(() => setPhase("open"));
      });
      return () => {
        cancelAnimationFrame(outer);
        cancelAnimationFrame(inner);
      };
    }
    if (phase === "closing") {
      const timer = setTimeout(() => setPhase("closed"), DURATION);
      return () => clearTimeout(timer);
    }
    if (phase === "open") {
      window.addEventListener("keydown", onKey);
      return () => window.removeEventListener("keydown", onKey);
    }
  }, [phase]);

  const isOpen = phase === "open";
  const transition = `transform ${DURATION}ms ease, opacity ${DURATION}ms ease`;

  return (
    <>
      <button
        ref={cardRef}
        type="button"
        onClick={open}
        aria-label={`Learn more about ${work.caption}`}
        className={`group relative block aspect-square w-full ${phase === "closed" ? "" : "invisible"}`}
      >
        <Image src={work.image} alt={work.caption} fill sizes="33vw" className="object-cover" />
        <span className="absolute inset-0 flex items-center justify-center text-accent bg-white/0 opacity-0 transition duration-300 group-hover:bg-white/40 group-hover:opacity-100">
          learn more
        </span>
      </button>

      {phase !== "closed" && geometry && (
        <div className="fixed inset-0 z-50" onClick={close}>
          <div
            className="absolute inset-0 bg-white"
            style={{ opacity: isOpen ? 0.9 : 0, transition }}
          />
          <div
            className="absolute"
            style={{
              left: geometry.left,
              top: geometry.top,
              width: geometry.size,
              height: geometry.size,
              transformOrigin: "top left",
              transform: isOpen ? "none" : geometry.from,
              transition,
              perspective: 1500,
            }}
          >
            <div
              className="relative h-full w-full shadow-2xl"
              style={{
                transformStyle: "preserve-3d",
                transform: isOpen ? "rotateX(-180deg)" : "none",
                transition,
              }}
            >
              <div className="absolute inset-0" style={faceStyle}>
                <Image src={work.image} alt={work.caption} fill sizes={`${MAX_SIZE}px`} className="object-cover" />
              </div>
              <div
                className="absolute inset-0 flex flex-col justify-center gap-4 overflow-auto bg-white p-8"
                style={{ ...faceStyle, transform: "rotateX(-180deg)" }}
              >
                <p className="leading-relaxed">{work.description}</p>
                {work.materials && (
                  <p className="leading-relaxed italic">{work.materials}</p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

// Hide each side of the card when it faces away.
const faceStyle = { backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" } as const;
