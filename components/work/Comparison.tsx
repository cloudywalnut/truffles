"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import type { Comparison as ComparisonData } from "@/content/projects";
import { cssVars } from "@/lib/css";

const MIN = 22,
  MAX = 78,
  KEY_STEP = 4;
const clamp = (percent: number) => Math.max(MIN, Math.min(MAX, percent));

/** Two photos with a divider that can be dragged, or moved with the arrow keys. */
export function Comparison({ comparison, showText }: { comparison: ComparisonData; showText?: boolean }) {
  const stage = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(50);
  const [dragging, setDragging] = useState(false);
  const { before, after } = comparison;
  const sides = [before, after];

  const moveTo = (x: number) => {
    const { left, width } = stage.current!.getBoundingClientRect();
    setPosition(clamp(((x - left) / width) * 100));
  };

  return (
    <div className="split" data-drag={dragging} style={cssVars({ "--at": `${position}%` })}>
      <div className="split-stage" ref={stage}>
        {sides.map(({ photo, title }) => (
          <figure key={title}>
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              quality={90}
              sizes="(max-width: 760px) 100vw, 760px"
              style={{ objectPosition: photo.position }}
            />
            <figcaption>{photo.caption}</figcaption>
          </figure>
        ))}
        <div
          className="split-handle"
          role="separator"
          aria-orientation="vertical"
          tabIndex={0}
          aria-label={`Divider between ${before.title.toLowerCase()} and ${after.title.toLowerCase()}`}
          aria-valuemin={MIN}
          aria-valuemax={MAX}
          aria-valuenow={Math.round(position)}
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            setDragging(true);
          }}
          onPointerMove={(e) => dragging && moveTo(e.clientX)}
          onPointerUp={() => setDragging(false)}
          onPointerCancel={() => setDragging(false)}
          onKeyDown={(e) => {
            if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
            e.preventDefault();
            const by = e.key === "ArrowLeft" ? -KEY_STEP : KEY_STEP;
            setPosition((p) => clamp(p + by));
          }}
        >
          <svg viewBox="0 0 32 32" aria-hidden="true">
            <path d="M12 10l-6 6 6 6M20 10l6 6-6 6" />
          </svg>
        </div>
      </div>
      {showText && (
        <div className="split-text">
          {sides.map(({ title, text }) => (
            <div key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
