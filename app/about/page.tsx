import type { Metadata } from "next";
import { Story } from "@/components/about/Story";
import { Flourish } from "@/components/ui/Logo";
import { Photo } from "@/components/ui/Photo";
import { aboutText, clients, principles } from "@/content/about";
import { company } from "@/content/site";

export const metadata: Metadata = { title: "About", description: company.description };

export default function AboutPage() {
  return (
    <>
      <section className="about">
        <div className="wrap">
          <div>
            <h1>{aboutText.title}</h1>
            {aboutText.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
          <div className="about-photos">
            {aboutText.photos.map((photo, i) =>
              i === 0 ? (
                <Photo key={photo.src} photo={photo} sizes="(max-width: 960px) 100vw, 600px" preload />
              ) : (
                <Photo
                  key={photo.src}
                  photo={photo}
                  sizes="(max-width: 960px) 50vw, 300px"
                  ratio="4 / 3"
                  caption={false}
                />
              ),
            )}
          </div>
        </div>
      </section>
      <Story />
      <section className="band dark principles">
        <div className="wrap">
          <div className="head">
            <h2>{aboutText.principles}</h2>
            <Flourish />
          </div>
          <div className="three">
            {principles.map(({ title, text }) => (
              <div key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="band" id="clients">
        <div className="wrap">
          <h2>{aboutText.clients}</h2>
          <div className="three clients">
            {clients.map(({ group, names }) => (
              <div key={group}>
                <h3>{group}</h3>
                <ul>
                  {names.map((name) => (
                    <li key={name}>{name}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
