import { games } from "@/content/games";
import { GameCard } from "@/components/game-card";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

export function GamesSection() {
  return (
    <section
      id="games"
      className="scroll-mt-24 border-t border-crust-800 px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading eyebrow="Our games" title="What we're building">
            Three projects in the oven. Each one is being built by the same small
            team, and each one gets talked about here first.
          </SectionHeading>
        </Reveal>

        <ul className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {games.map((game, index) => (
            <li key={game.slug} className="h-full">
              <Reveal delay={index * 110} className="h-full">
                <GameCard game={game} index={index} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
