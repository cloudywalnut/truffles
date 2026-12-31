import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Photo } from "@/components/ui/Photo";
import { Comparison } from "@/components/work/Comparison";
import { ProjectCard } from "@/components/work/ProjectCard";
import { projects } from "@/content/projects";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: `${project.client}: ${project.kind.toLowerCase()}`,
    description: project.facts.map((fact) => fact.text).join(" "),
    openGraph: { images: [project.cover.src] },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index < 0) notFound();
  const project = projects[index];
  // The next three in the list, starting again from the top when it ends.
  const more = [...projects.slice(index + 1), ...projects.slice(0, index)].slice(0, 3);

  return (
    <>
      <article className="wrap case">
        <div className="case-text">
          <nav aria-label="Breadcrumb">
            <Link href="/work">Work</Link> / {project.client}
          </nav>
          <h1>{project.title}</h1>
          <p className="kind">{project.kind}</p>
          <dl>
            {project.facts.map((fact) => (
              <div key={fact.title}>
                <dt>{fact.title}</dt>
                <dd>{fact.text}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="case-media">
          <Photo photo={project.cover} sizes="(max-width: 960px) 100vw, 780px" preload />
          {project.photos.length > 0 && (
            <div className="case-photos">
              {project.photos.map((photo) => (
                <Photo key={photo.src} photo={photo} sizes="(max-width: 960px) 50vw, 780px" ratio="3 / 2" />
              ))}
            </div>
          )}
          {project.more && (
            <div className="case-more">
              <h2>{project.more.title}</h2>
              <p>{project.more.text}</p>
            </div>
          )}
          {project.comparison && (
            <div className="case-more">
              <h2>From the plan to the day</h2>
              <Comparison comparison={project.comparison} showText />
            </div>
          )}
        </div>
      </article>
      {more.length > 0 && (
        <section className="band white">
          <div className="wrap">
            <div className="head">
              <h2>More work</h2>
              <Link className="text-link" href="/work">
                All work
              </Link>
            </div>
            <div className="cards">
              {more.map((p) => (
                <ProjectCard key={p.slug} project={p} heading="h3" />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
