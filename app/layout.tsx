import type { Metadata, Viewport } from "next";
import { Figtree, Marcellus } from "next/font/google";
import type { ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { checkContent } from "@/content/check";
import { photos } from "@/content/photos";
import { company, siteUrl } from "@/content/site";
import { openingScript } from "@/lib/opening";
import "@/styles/index.css";

if (process.env.NODE_ENV === "development" || process.env.NEXT_PHASE === "phase-production-build") checkContent();

const marcellus = Marcellus({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-marcellus",
  fallback: ["Georgia", "serif"],
});
const figtree = Figtree({
  weight: ["400", "600"],
  subsets: ["latin"],
  variable: "--font-figtree",
  fallback: ["Arial", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${company.fullName}: corporate events, designed and built`, template: `%s | ${company.fullName}` },
  description: company.description,
  openGraph: { type: "website", siteName: company.fullName, images: [photos.cablesStage.src] },
};
export const viewport: Viewport = { themeColor: "#ffffff", colorScheme: "light" };

export default function RootLayout({ children }: { children: ReactNode }) {
  // suppressHydrationWarning: openingScript sets data-intro on <html> before React starts.
  return (
    <html
      lang="en"
      className={`${marcellus.variable} ${figtree.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body>
        <script dangerouslySetInnerHTML={{ __html: openingScript }} />
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
