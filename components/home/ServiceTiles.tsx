import Link from "next/link";
import { homeText } from "@/content/home";
import { services } from "@/content/services";
import { Photo } from "../ui/Photo";

export function ServiceTiles() {
  return (
    <section className="band white">
      <div className="wrap bento">
        <div className="bento-intro dark brown">
          <h2>{homeText.services}</h2>
          <Link className="text-link" href="/services">
            All services
          </Link>
        </div>
        {services.map(({ id, name, short, photo }) => (
          <Link key={id} href={`/services#${id}`} className="tile">
            <Photo photo={photo} sizes="(max-width: 960px) 100vw, 600px" ratio="auto" caption={false} />
            <div>
              <h3>{name}</h3>
              <p>{short}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
