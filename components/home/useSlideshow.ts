import { useEffect, useRef, useState } from "react";
import { LIMIT_MS, OPENED, isOpening } from "@/lib/opening";

export const SECONDS = 4.5;

/** Which slide is showing, and whether the slideshow should be moving. */
export function useSlideshow(count: number) {
  const section = useRef<HTMLElement>(null);
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [opening, setOpening] = useState(false);
  const [onScreen, setOnScreen] = useState(true);
  // Held while the visitor points at the photos, or tabs into them.
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const [loaded, setLoaded] = useState<ReadonlySet<number>>(new Set());

  const step = (by: number) => setCurrent((n) => (n + by + count) % count);
  // Move on only when the next photo has arrived, so a slow connection never shows an empty frame.
  const nextIsReady = loaded.has((current + 1) % count);
  const running = count > 1 && playing && !opening && onScreen && !hover && !focus && nextIsReady;

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), { threshold: 0.2 });
    observer.observe(section.current!);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isOpening()) return;
    const opened = () => setOpening(false);
    const limit = setTimeout(opened, LIMIT_MS);
    setOpening(true);
    addEventListener(OPENED, opened);
    return () => {
      clearTimeout(limit);
      removeEventListener(OPENED, opened);
    };
  }, []);

  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => setCurrent((n) => (n + 1) % count), SECONDS * 1000);
    return () => clearTimeout(timer);
  }, [running, current, count]);

  return {
    section,
    current,
    running,
    playing,
    step,
    setHover,
    setFocus,
    show: setCurrent,
    togglePlaying: () => setPlaying((p) => !p),
    markLoaded: (index: number) => setLoaded((all) => (all.has(index) ? all : new Set(all).add(index))),
  };
}
