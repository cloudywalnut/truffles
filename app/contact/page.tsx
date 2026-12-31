import type { Metadata } from "next";
import { BriefForm } from "@/components/contact/BriefForm";
import { Photo } from "@/components/ui/Photo";
import { pageText } from "@/content/pages";
import { photos } from "@/content/photos";
import { company } from "@/content/site";

const text = pageText.contact;
export const metadata: Metadata = { title: "Contact", description: text.description };

export default function ContactPage() {
  return (
    <section className="contact">
      <div className="wrap">
        <div>
          <h1>{text.title}</h1>
          <p>{text.intro}</p>
          <BriefForm />
        </div>
        <aside className="dark brown">
          <Photo photo={photos.cablesLawn} sizes="420px" ratio="4 / 3" />
          <h2>Call or message us</h2>
          <a href={company.phone.link}>{company.phone.display}</a>
          <h2>What happens next</h2>
          <p>{text.next}</p>
        </aside>
      </div>
    </section>
  );
}
