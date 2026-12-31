"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { company, pages } from "@/content/site";
import { Icon } from "../ui/Icon";
import { Wordmark } from "../ui/Logo";

export function Header() {
  const path = usePathname();
  // The phone menu belongs to the page it was opened on, so any page change closes it, the Back button included.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const open = openOn === path;
  const close = () => setOpenOn(null);
  const isCurrent = (href: string) => path === href || path.startsWith(`${href}/`);

  return (
    <header
      className="site-header"
      onKeyDown={(e) => {
        if (e.key !== "Escape" || !open) return;
        close();
        menuButton.current?.focus();
      }}
    >
      <div className="wrap">
        <Link href="/" aria-label={`${company.name}, home`} onClick={close}>
          <Wordmark />
        </Link>
        <button
          ref={menuButton}
          className="menu-button"
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpenOn(open ? null : path)}
        >
          <i />
          <i />
          <i />
        </button>
        <nav id="site-nav" aria-label="Main" data-open={open}>
          {pages.map(({ name, href }) => (
            <Link key={href} href={href} onClick={close} aria-current={isCurrent(href) ? "page" : undefined}>
              {name}
            </Link>
          ))}
          <a
            className="download"
            href={company.profile}
            download
            title="Download our company profile (PDF)"
            onClick={close}
          >
            Company profile
            <Icon name="download" />
          </a>
        </nav>
      </div>
    </header>
  );
}
