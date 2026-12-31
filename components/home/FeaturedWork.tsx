import Link from "next/link";
import { featured, homeText } from "@/content/home";
import { getProject } from "@/content/projects";
import { Photo } from "../ui/Photo";

export function FeaturedWork() {
  const lead = getProject(featured.lead.slug);
  return (
    <section className="band">
      <div className="wrap">
        <div className="head">
          <h2>{homeText.work}</h2>
          <Link className="text-link" href="/work">
            All work
          </Link>
        </div>
        <div className="featured">
          <Link href={`/work/${lead.slug}`} className="lead">
            <Photo photo={featured.lead.photo} sizes="(max-width: 960px) 100vw, 640px" caption={false} />
            <div>
              <small>{lead.client}</small>
              <h3>{lead.title}</h3>
              <p>
                {lead.facts
                  .slice(0, 2)
                  .map((fact) => fact.text)
                  .join(" ")}
              </p>
            </div>
          </Link>
          <ul>
            {featured.others.map(getProject).map(({ slug, client, title, cover }) => (
              <li key={slug}>
                <Link href={`/work/${slug}`}>
                  <Photo photo={cover} sizes="200px" ratio="3 / 2" caption={false} />
                  <div>
                    <small>{client}</small>
                    <h3>{title}</h3>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
