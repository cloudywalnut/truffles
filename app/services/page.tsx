import type { Metadata } from "next";
import Link from "next/link";
import { PageHead } from "@/components/ui/PageHead";
import { Photo } from "@/components/ui/Photo";
import { pageText } from "@/content/pages";
import { services } from "@/content/services";

const text = pageText.services;
export const metadata: Metadata = { title: "Services", description: text.description };

export default function ServicesPage() {
  return (
    <>
      <PageHead title={text.title}>{text.intro}</PageHead>
      <div className="wrap service-list">
        {services.map(({ id, name, detail, photo, example }, i) => (
          <article key={id} id={id}>
            <Photo photo={photo} sizes="(max-width: 560px) 100vw, 590px" preload={i < 2} />
            <h2>{name}</h2>
            <p>{detail}</p>
            <Link className="text-link" href={`/work/${example.slug}`}>
              See {example.label}
            </Link>
          </article>
        ))}
      </div>
    </>
  );
}
