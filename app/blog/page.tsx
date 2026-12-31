import type { Metadata } from "next";
import Link from "next/link";
import { PageHead } from "@/components/ui/PageHead";
import { Photo } from "@/components/ui/Photo";
import { posts } from "@/content/blog";
import { pageText } from "@/content/pages";

const text = pageText.blog;
export const metadata: Metadata = { title: "Blog", description: text.description };

export default function BlogPage() {
  return (
    <>
      <PageHead title={text.title}>{text.intro}</PageHead>
      <div className="wrap posts">
        {posts.map(({ slug, topic, title, intro, photo }, i) => {
          const large = i === 0;
          return (
            <Link key={slug} href={`/blog/${slug}`} className="post">
              <Photo
                photo={photo}
                sizes={`(max-width: 760px) 100vw, ${large ? 700 : 400}px`}
                ratio={large ? "16 / 9" : "3 / 2"}
                caption={false}
                preload={large}
              />
              <div>
                <small>{topic}</small>
                <h2>{title}</h2>
                <p>{intro}</p>
              </div>
            </Link>
          );
        })}
      </div>
    </>
  );
}
