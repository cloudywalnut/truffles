// Runs in development and when the site is built. It stops with a clear message if the content has a
// mistake that visitors would notice: a missing photo, a link to a hidden project, a repeated address.
import { existsSync } from "node:fs";
import { join } from "node:path";
import { aboutText, story } from "./about";
import { posts } from "./blog";
import { clientStrip, featured, gallery, processProject, slides } from "./home";
import type { Photo } from "./photos";
import { projects } from "./projects";
import { services } from "./services";
import { company } from "./site";

export function checkContent() {
  const problems: string[] = [];

  const needProject = (slug: string | undefined, where: string) => {
    if (slug && !projects.some((p) => p.slug === slug))
      problems.push(`${where} links to the project "${slug}", which is hidden or does not exist.`);
  };
  const needFile = (path: string, where: string) => {
    if (!existsSync(join(process.cwd(), "public", path)))
      problems.push(`${where} uses public${path}, which does not exist.`);
  };
  const needPhotos = (list: Photo[], where: string) => list.forEach((photo) => needFile(photo.src, where));
  const needUnique = (list: string[], where: string) => {
    list
      .filter((item, i) => list.indexOf(item) !== i)
      .forEach((item) => problems.push(`${where}: "${item}" is used twice.`));
  };

  needFile(company.profile, "The company profile link");
  needUnique(
    projects.map((p) => p.slug),
    "Project slugs",
  );
  needUnique(
    posts.map((p) => p.slug),
    "Blog slugs",
  );
  needUnique(
    services.map((s) => s.id),
    "Service ids",
  );

  for (const p of projects) {
    const { before, after } = p.comparison ?? {};
    needPhotos(
      [p.cover, ...p.photos, ...(before && after ? [before.photo, after.photo] : [])],
      `The project "${p.client}"`,
    );
  }
  for (const s of services) {
    needPhotos([s.photo], `The service "${s.name}"`);
    needProject(s.example.slug, `The service "${s.name}"`);
  }
  for (const p of posts) {
    needPhotos([p.photo], `The article "${p.title}"`);
    needProject(p.project?.slug, `The article "${p.title}"`);
  }
  for (const s of slides) {
    needPhotos([s.photo], `The home page slide "${s.kind}"`);
    needProject(s.slug, `The home page slide "${s.kind}"`);
  }
  for (const s of story) {
    needPhotos([s.photo], `The About story "${s.title}"`);
    needProject(s.slug, `The About story "${s.title}"`);
  }
  needPhotos([...gallery, featured.lead.photo], "The home page");
  needPhotos(aboutText.photos, "The About page");
  clientStrip.forEach((c) => needProject(c.slug, `The client name "${c.name}"`));
  [featured.lead.slug, ...featured.others, processProject].forEach((slug) => needProject(slug, "The home page"));
  if (projects.some((p) => p.slug === processProject && !p.comparison))
    problems.push(`The home page needs a "comparison" in the project "${processProject}".`);

  if (problems.length) throw new Error(`Please fix the content:\n- ${problems.join("\n- ")}`);
}
