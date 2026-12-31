import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Photo } from "@/components/ui/Photo";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { posts } from "@/content/blog";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => posts.map(({ slug }) => ({ slug }));
const findPost = async ({ params }: Props) => {
  const { slug } = await params;
  return posts.find((p) => p.slug === slug);
};

export async function generateMetadata(props: Props): Promise<Metadata> {
  const post = await findPost(props);
  return post
    ? { title: post.title, description: post.intro, openGraph: { type: "article", images: [post.photo.src] } }
    : {};
}

export default async function PostPage(props: Props) {
  const post = await findPost(props);
  if (!post) notFound();
  const others = posts.filter((p) => p !== post).slice(0, 4);

  return (
    <div className="wrap article">
      <article>
        <nav aria-label="Breadcrumb">
          <Link href="/blog">Blog</Link> / {post.topic}
        </nav>
        <h1>{post.title}</h1>
        <p className="lede">{post.intro}</p>
        <Photo photo={post.photo} sizes="(max-width: 960px) 100vw, 790px" preload />
        {post.sections.map(({ title, text }) => (
          <section key={title}>
            <h2>{title}</h2>
            <p>{text}</p>
          </section>
        ))}
        {post.project && (
          <Link className="text-link" href={`/work/${post.project.slug}`}>
            {post.project.label}
          </Link>
        )}
      </article>
      <aside>
        {others.length > 0 && (
          <>
            <h2>More to read</h2>
            <ul>
              {others.map(({ slug, topic, title, photo }) => (
                <li key={slug}>
                  <Link href={`/blog/${slug}`}>
                    <Photo photo={photo} sizes="120px" ratio="3 / 2" caption={false} />
                    <div>
                      <small>{topic}</small>
                      <h3>{title}</h3>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </>
        )}
        <div className="dark brown">
          <h2>Planning an event?</h2>
          <p>Send us the date, the number of guests and what it is for.</p>
          <WhatsAppLink>Message us on WhatsApp</WhatsAppLink>
        </div>
      </aside>
    </div>
  );
}
