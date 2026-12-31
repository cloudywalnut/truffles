import Image from "next/image";
import Link from "next/link";
import { slides } from "@/content/home";
import { cssVars } from "@/lib/css";
import { Icon } from "../ui/Icon";
import type { useSlideshow } from "./useSlideshow";

export function Slideshow({ show }: { show: ReturnType<typeof useSlideshow> }) {
  const slide = slides[show.current];
  return (
    <div
      className="viewer"
      role="group"
      aria-roledescription="slideshow"
      aria-label="Photos of our events"
      onPointerEnter={(e) => e.pointerType === "mouse" && show.setHover(true)}
      onPointerLeave={() => show.setHover(false)}
      onFocus={(e) => e.target.matches(":focus-visible") && show.setFocus(true)}
      onBlur={() => show.setFocus(false)}
    >
      <span className="seal">
        <img src="/icon.svg" alt="" width={96} height={96} />
      </span>
      <div className="viewer-photo">
        {slides.map(({ photo }, i) => {
          const isCurrent = i === show.current;
          return (
            <Image
              key={i}
              src={photo.src}
              alt={isCurrent ? photo.alt : ""}
              aria-hidden={!isCurrent}
              data-on={isCurrent}
              fill
              quality={90}
              sizes="(max-width: 960px) 100vw, 680px"
              preload={i === 0}
              loading={i === 0 ? undefined : "eager"}
              style={{ objectPosition: photo.position }}
              onLoad={() => show.markLoaded(i)}
            />
          );
        })}
        <div className="viewer-bar">
          <Link href={`/work/${slide.slug}`} aria-live={show.running ? "off" : "polite"}>
            <b>{slide.client}</b>
            <span>{slide.note}</span>
          </Link>
          <div>
            <button aria-label="Previous event" onClick={() => show.step(-1)}>
              <Icon name="left" />
            </button>
            <button aria-label={show.playing ? "Pause slideshow" : "Play slideshow"} onClick={show.togglePlaying}>
              <Icon name={show.playing ? "pause" : "play"} />
            </button>
            <button aria-label="Next event" onClick={() => show.step(1)}>
              <Icon name="right" />
            </button>
          </div>
        </div>
      </div>
      <ol style={cssVars({ "--count": slides.length })}>
        {slides.map(({ client, note, photo }, i) => (
          <li key={i}>
            <button
              aria-current={i === show.current}
              aria-label={`${client}, ${note}`}
              title={`${client}, ${note}`}
              onClick={() => show.show(i)}
            >
              <Image src={photo.src} alt="" fill sizes="120px" />
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
