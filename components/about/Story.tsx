import Link from "next/link";
import { aboutText, story } from "@/content/about";
import { Photo } from "../ui/Photo";

export function Story() {
  const { title, paragraphs, ending } = aboutText.story;
  return (
    <section className="band white story">
      <div className="wrap">
        <div className="story-intro">
          <h2>{title}</h2>
          <div>
            {paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </div>
        <ol>
          {story.map((chapter) => (
            <li key={chapter.slug}>
              <Link href={`/work/${chapter.slug}`} aria-label={chapter.title}>
                <Photo photo={chapter.photo} sizes="(max-width: 560px) 100vw, 400px" ratio="4 / 3" caption={false} />
              </Link>
              <h3>{chapter.title}</h3>
              <p>{chapter.text}</p>
            </li>
          ))}
        </ol>
        <div className="story-foot">
          <p className="story-end">{ending}</p>
          <Link className="text-link" href="/work">
            See all our work
          </Link>
        </div>
      </div>
    </section>
  );
}
