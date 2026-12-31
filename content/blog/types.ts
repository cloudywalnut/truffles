import type { Photo } from "../photos";

export type Post = {
  /** The address: /blog/<slug>. */
  slug: string;
  /** Set to true to keep an article off the site while you work on it. */
  draft?: boolean;
  topic: string;
  title: string;
  intro: string;
  photo: Photo;
  sections: { title: string; text: string }[];
  /** Optional link to a project at the end. */
  project?: { slug: string; label: string };
};
