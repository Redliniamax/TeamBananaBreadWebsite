import Image from "next/image";
import { games } from "@/content/games";
import { Reveal } from "@/components/reveal";

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden px-5 pt-14 pb-20 sm:px-8 sm:pt-20 sm:pb-28"
    >
      {/* Warm glow behind the logo. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[-14rem] left-1/2 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-ember-600/25 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-[1.15fr_1fr] md:gap-16">
        <Reveal>
          <p className="font-display text-sm font-bold tracking-[0.22em] text-toasted uppercase">
            Independent game studio
          </p>

          <h1 className="mt-4 font-display text-5xl leading-[0.95] font-extrabold tracking-tight text-cream-100 sm:text-6xl lg:text-7xl">
            We make games
            <br />
            <span className="text-toasted">from scratch.</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-cream-200">
            Team Banana Bread is a small crew of independent developers. We are
            currently building{" "}
            {games.map((game, index) => (
              <span key={game.slug}>
                <span className="font-semibold text-banana-300">
                  {game.title}
                </span>
                {index < games.length - 2
                  ? ", "
                  : index === games.length - 2
                    ? " and "
                    : "."}
              </span>
            ))}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#games"
              className="rounded-full bg-ember-500 px-7 py-3.5 font-display text-base font-bold text-crust-950 shadow-lg shadow-ember-600/25 transition hover:-translate-y-0.5 hover:bg-ember-400"
            >
              See what we&rsquo;re building
            </a>
            <a
              href="#contact"
              className="rounded-full border border-crust-600 px-7 py-3.5 font-display text-base font-bold text-cream-100 transition hover:-translate-y-0.5 hover:border-banana-300 hover:text-banana-300"
            >
              Follow along
            </a>
          </div>
        </Reveal>

        <Reveal delay={120} className="order-first md:order-last">
          <div className="relative mx-auto w-full max-w-sm">
            <div
              aria-hidden="true"
              className="absolute inset-6 rounded-full bg-toast-400/20 blur-2xl"
            />
            <Image
              src="/logo.webp"
              alt="Team Banana Bread logo: a slice of banana bread with a controller cable for a stem"
              width={560}
              height={560}
              priority
              /* The source art is a circle on an opaque square, so clip the
                 corners away rather than letting them sit on the background. */
              className="animate-float-slow relative w-full rounded-full drop-shadow-2xl"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
