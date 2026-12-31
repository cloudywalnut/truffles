import Link from "next/link";
import { clientStrip } from "@/content/home";

export function ClientStrip() {
  return (
    <section className="names" aria-label="Selected clients">
      <div className="wrap">
        {clientStrip.map(({ name, slug }) => (
          <Link key={name} href={slug ? `/work/${slug}` : "/about#clients"}>
            {name}
          </Link>
        ))}
        <Link className="text-link" href="/about#clients">
          All clients
        </Link>
      </div>
    </section>
  );
}
