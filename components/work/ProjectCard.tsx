import Link from "next/link";
import type { Project } from "@/content/projects";
import { Photo } from "../ui/Photo";

type Props = { project: Project; heading?: "h2" | "h3"; showTitle?: boolean };

export function ProjectCard({ project, heading: Heading = "h2", showTitle }: Props) {
  return (
    <Link href={`/work/${project.slug}`} className="card">
      <Photo photo={project.cover} sizes="(max-width: 760px) 50vw, 400px" ratio="3 / 2" caption={false} />
      <small>{project.kind}</small>
      <Heading>{project.client}</Heading>
      {showTitle && <p>{project.title}</p>}
    </Link>
  );
}
