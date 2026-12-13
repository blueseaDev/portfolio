import { SectionSpy } from "@/components/section-spy";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Experience } from "@/components/sections/experience";
import { Hero } from "@/components/sections/hero";
import { TechMarquee } from "@/components/sections/marquee";
import { Stack } from "@/components/sections/stack";
import { Work } from "@/components/sections/work";
import { site } from "@/content/site";

const sectionIds = site.nav.map((n) => n.id);

export default function Home() {
  return (
    <>
      <SectionSpy ids={sectionIds} />
      <Hero />
      <TechMarquee />
      <Work />
      <Experience />
      <Stack />
      <About />
      <Contact />
    </>
  );
}
