import Link from "next/link";
import { services } from "@/content/services";
import { company, pages } from "@/content/site";
import { PrimaryLogo } from "../ui/Logo";

// Services has its own column.
const mainPages = pages.filter((page) => page.href !== "/services");

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div>
          <PrimaryLogo />
        </div>
        <nav aria-label="Pages">
          <h2>{company.name}</h2>
          {mainPages.map(({ name, href }) => (
            <Link key={href} href={href}>
              {name}
            </Link>
          ))}
          <Link href="/#process">How we work</Link>
          <a href={company.profile} download>
            Company profile (PDF)
          </a>
        </nav>
        <nav aria-label="Services">
          <h2>Services</h2>
          {services.map(({ id, name }) => (
            <Link key={id} href={`/services#${id}`}>
              {name}
            </Link>
          ))}
        </nav>
        <div>
          <h2>Call or message us</h2>
          <a href={company.phone.link}>{company.phone.display}</a>
        </div>
      </div>
    </footer>
  );
}
