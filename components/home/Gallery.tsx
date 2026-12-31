"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { gallery, homeText } from "@/content/home";
import { Icon } from "../ui/Icon";

export function Gallery() {
  const strip = useRef<HTMLUListElement>(null);
  const viewer = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState(0);
  const photo = gallery[current];

  const scroll = (direction: number) => {
    const el = strip.current!;
    el.scrollBy({ left: direction * el.clientWidth * 0.8, behavior: "smooth" });
  };
  const step = (by: number) => setCurrent((n) => (n + by + gallery.length) % gallery.length);
  const enlarge = (index: number) => {
    setCurrent(index);
    viewer.current!.showModal();
  };
  const close = () => viewer.current!.close();

  return (
    <section className="band white">
      <div className="wrap">
        <div className="head">
          <h2>{homeText.gallery}</h2>
          <div className="arrows">
            <button aria-label="Earlier photos" onClick={() => scroll(-1)}>
              <Icon name="left" />
            </button>
            <button aria-label="More photos" onClick={() => scroll(1)}>
              <Icon name="right" />
            </button>
          </div>
        </div>
        <ul className="strip" ref={strip}>
          {gallery.map((p, i) => (
            <li key={p.src}>
              <button onClick={() => enlarge(i)} aria-label={`Enlarge: ${p.caption}`}>
                <Image src={p.src} alt={p.alt} fill sizes="320px" />
              </button>
              <p>{p.caption}</p>
            </li>
          ))}
        </ul>
        <dialog
          ref={viewer}
          className="lightbox"
          aria-label="Photo"
          onClick={(e) => e.target === e.currentTarget && close()}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") step(1);
            if (e.key === "ArrowLeft") step(-1);
          }}
        >
          <div className="lightbox-photo">
            <Image key={photo.src} src={photo.src} alt={photo.alt} fill quality={90} sizes="820px" />
          </div>
          <div className="lightbox-bar">
            <p>{photo.caption}</p>
            <div className="arrows">
              <button aria-label="Previous photo" onClick={() => step(-1)}>
                <Icon name="left" />
              </button>
              <button aria-label="Next photo" onClick={() => step(1)}>
                <Icon name="right" />
              </button>
              <button className="close" onClick={close}>
                Close
              </button>
            </div>
          </div>
        </dialog>
      </div>
    </section>
  );
}
