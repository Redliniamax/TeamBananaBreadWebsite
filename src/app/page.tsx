import { ContactSection } from "@/components/contact-section";
import { GamesSection } from "@/components/games-section";
import { Hero } from "@/components/hero";
import { StudioSection } from "@/components/studio-section";

export default function HomePage() {
  return (
    <main id="main">
      <Hero />
      <GamesSection />
      <StudioSection />
      <ContactSection />
    </main>
  );
}
