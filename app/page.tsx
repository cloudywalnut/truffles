import { ClientStrip } from "@/components/home/ClientStrip";
import { Closing } from "@/components/home/Closing";
import { FeaturedWork } from "@/components/home/FeaturedWork";
import { Gallery } from "@/components/home/Gallery";
import { Hero } from "@/components/home/Hero";
import { Intro } from "@/components/home/Intro";
import { Process } from "@/components/home/Process";
import { ServiceTiles } from "@/components/home/ServiceTiles";

export default function HomePage() {
  return (
    <>
      <Intro />
      <Hero />
      <ClientStrip />
      <ServiceTiles />
      <FeaturedWork />
      <Process />
      <Gallery />
      <Closing />
    </>
  );
}
