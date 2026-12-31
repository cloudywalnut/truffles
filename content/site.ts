// Company details used across the whole site.
export const company = {
  name: "Truffles",
  fullName: "Truffles Event Design",
  description:
    "Truffles is an event design and production company. We plan the event with you, build it, and run it on the day.",
  phone: { display: "+92 345 2495252", link: "tel:+923452495252" },
  /** Digits only, with the country code. */
  whatsapp: "923452495252",
  /** A file in the public folder. */
  profile: "/Truffles-Company-Profile.pdf",
};

// The top menu and the footer.
export const pages = [
  { name: "Work", href: "/work" },
  { name: "Services", href: "/services" },
  { name: "About", href: "/about" },
  { name: "Blog", href: "/blog" },
  { name: "Contact", href: "/contact" },
];

// Messages already typed in when a visitor opens WhatsApp.
export const greetings = {
  brief: "Hello Truffles, I would like to send you a brief for an event.",
  question: "Hello Truffles, I have a question about an event.",
};

export const whatsappLink = (message: string) =>
  `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(message)}`;

// The address of the live site, for link previews and the sitemap. Netlify and Vercel provide it when they
// build the site. Anywhere else, or to override it, set NEXT_PUBLIC_SITE_URL.
const { NEXT_PUBLIC_SITE_URL, NETLIFY, URL: netlifyUrl, VERCEL_PROJECT_PRODUCTION_URL: vercelHost } = process.env;
export const siteUrl =
  NEXT_PUBLIC_SITE_URL || (NETLIFY && netlifyUrl) || (vercelHost && `https://${vercelHost}`) || "http://localhost:3000";
