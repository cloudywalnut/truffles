"use client";
import Link from "next/link";
import { Fragment } from "react";
import { hero, slides } from "@/content/home";
import { cssVars } from "@/lib/css";
import { WhatsAppLink } from "../ui/WhatsAppLink";
import { Slideshow } from "./Slideshow";
import { SECONDS, useSlideshow } from "./useSlideshow";

export function Hero() {
  const show = useSlideshow(slides.length);
  return (
    <section
      className="hero"
      ref={show.section}
      data-running={show.running}
      style={cssVars({ "--slide": `${SECONDS}s` })}
    >
      <div className="wrap">
        <div className="hero-text">
          <Headline lines={hero.headline} />
          <p className="sr">Our events include {slides.map((s) => s.kind.toLowerCase()).join(", ")}.</p>
          <p className="event-kind" aria-hidden="true">
            <em key={show.current}>{slides[show.current].kind}</em>
          </p>
          <p>{hero.text}</p>
          <div className="actions">
            <WhatsAppLink>Send your brief on WhatsApp</WhatsAppLink>
            <Link className="text-link" href="/work">
              See our work
            </Link>
          </div>
        </div>
        <Slideshow show={show} />
      </div>
    </section>
  );
}

/** Each word rises into place a moment after the one before it. */
function Headline({ lines }: { lines: string[] }) {
  return (
    <h1>
      {lines.map((line, l) => {
        const before = lines.slice(0, l).join(" ").split(" ").filter(Boolean).length;
        return (
          <span key={line}>
            {line.split(" ").map((word, w) => (
              <Fragment key={w}>
                <i style={cssVars({ "--w": before + w })}>{word}</i>{" "}
              </Fragment>
            ))}
          </span>
        );
      })}
    </h1>
  );
}
