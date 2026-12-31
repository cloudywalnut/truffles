"use client";
import { useEffect, useRef, useState } from "react";
import { chime } from "@/lib/chime";
import { primary } from "@/lib/marks";
import { OPENED, isOpening } from "@/lib/opening";
import { PrimaryLogo } from "../ui/Logo";

// The opening of the home page: the logo draws in on dark brown (styles/intro.css), then the whole
// screen condenses into the round seal in the hero. lib/opening.ts decides whether it plays.

const HOLD_MS = 180;
const CLOSE = { duration: 720, delay: 60, easing: "cubic-bezier(0.7, 0, 0.2, 1)" };
/** Roughly when the stamp lands, in seconds, so the last note can meet it. */
const LANDING = 1.8;

// The script T is the same shape in the logo and in app/icon.svg.
// These numbers place the first exactly on the second, in icon units.
const ICON = 512;
const LOGO_TO_ICON = { scale: 0.77676, x: 85.51, y: 144.61 };

/** Where the screen and the logo have to end up to match the seal. */
function landing(seal: DOMRect, logo: DOMRect) {
  const x = seal.left + seal.width / 2,
    y = seal.top + seal.height / 2;
  const unit = seal.width / ICON;
  const farthestCorner = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  return {
    circle: (radius: number) => `circle(${radius}px at ${x}px ${y}px)`,
    from: farthestCorner,
    to: seal.width / 2,
    logo: `translate(${seal.left + LOGO_TO_ICON.x * unit - logo.left}px, ${seal.top + LOGO_TO_ICON.y * unit - logo.top}px) scale(${(LOGO_TO_ICON.scale * unit * primary.w) / logo.width})`,
  };
}

function condense(screen: HTMLElement) {
  const logo = screen.querySelector(".primary-logo")!,
    rest = screen.querySelector(".logo-rest")!;
  const seal = document.querySelector(".seal")?.getBoundingClientRect();
  const sealIsVisible = seal && seal.bottom > 0 && seal.top < innerHeight;
  if (!sealIsVisible) return [screen.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 250, fill: "both" })];

  const end = landing(seal, logo.getBoundingClientRect());
  return [
    rest.animate(
      [
        { opacity: 1, transform: "none" },
        { opacity: 0, transform: "translateX(-90px)" },
      ],
      { duration: 240, easing: "ease-in", fill: "both" },
    ),
    logo.animate([{ transform: "translate(0px, 0px) scale(1)" }, { transform: end.logo }], { ...CLOSE, fill: "both" }),
    screen.animate([{ clipPath: end.circle(end.from) }, { clipPath: end.circle(end.to) }], { ...CLOSE, fill: "both" }),
  ];
}

const SKIP_EVENTS = ["pointerdown", "keydown", "wheel", "touchmove"] as const;
const allFinished = (animations: Animation[]) => Promise.all(animations.map((a) => a.finished));

export function Intro() {
  const screen = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!isOpening()) return;
    const html = document.documentElement,
      el = screen.current!;
    let state: "drawing" | "closing" | "stopped" = "drawing";
    let hold: ReturnType<typeof setTimeout> | undefined;
    let animations: Animation[] = [];
    const cancelChime = chime(LANDING);

    const close = async () => {
      if (state !== "drawing") return;
      state = "closing";
      html.dataset.intro = "closing";
      dispatchEvent(new Event(OPENED));
      animations = condense(el);
      try {
        await allFinished(animations);
      } catch {
        return;
      } // cancelled below
      html.dataset.intro = "done";
      setDone(true);
    };

    allFinished(el.getAnimations({ subtree: true })).then(
      () => {
        hold = setTimeout(close, HOLD_MS);
      },
      () => {},
    );
    SKIP_EVENTS.forEach((e) => addEventListener(e, close, { passive: true }));

    return () => {
      if (state === "drawing") cancelChime();
      if (state === "closing") html.dataset.intro = "done";
      state = "stopped";
      clearTimeout(hold);
      animations.forEach((a) => a.cancel());
      SKIP_EVENTS.forEach((e) => removeEventListener(e, close));
    };
  }, []);

  return done ? null : (
    <div className="intro" ref={screen} aria-hidden="true">
      <PrimaryLogo decorative />
    </div>
  );
}
