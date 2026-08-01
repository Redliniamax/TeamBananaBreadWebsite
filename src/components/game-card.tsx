import type { CSSProperties } from "react";
import type { Game } from "@/content/games";

/**
 * The accent colour is injected as a CSS variable rather than an interpolated
 * class name, so Tailwind's scanner still sees every class as a static string.
 */
export function GameCard({ game, index }: { game: Game; index: number }) {
  return (
    <article
      style={{ "--accent": game.accent } as CSSProperties}
      className="group relative flex h-full flex-col overflow-hidden rounded-card border border-crust-700 bg-crust-900/70 p-7 transition duration-300 hover:-translate-y-1 hover:border-[var(--accent)] sm:p-8"
    >
      {/* Accent wash that warms up on hover. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-16 h-56 w-56 rounded-full bg-[var(--accent)] opacity-[0.09] blur-2xl transition-opacity duration-500 group-hover:opacity-20"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1 bg-[var(--accent)]"
      />

      <div className="relative flex items-center justify-between gap-4">
        <span
          aria-hidden="true"
          className="font-display text-5xl font-extrabold text-crust-700 transition-colors duration-300 group-hover:text-[var(--accent)]/40"
        >
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="rounded-full border border-[var(--accent)]/40 bg-[var(--accent)]/10 px-3 py-1 text-xs font-bold tracking-wider text-[var(--accent)] uppercase">
          {game.status}
        </span>
      </div>

      <h3 className="relative mt-5 font-display text-3xl font-extrabold tracking-tight text-cream-100">
        {game.title}
      </h3>

      <p className="relative mt-2 font-display text-lg font-semibold text-[var(--accent)]">
        {game.tagline}
      </p>

      <p className="relative mt-4 leading-relaxed text-cream-200/85">
        {game.description}
      </p>

      {game.tags.length > 0 && (
        <ul className="relative mt-6 flex flex-wrap gap-2">
          {game.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full bg-crust-800 px-3 py-1 text-xs font-semibold text-cream-200"
            >
              {tag}
            </li>
          ))}
        </ul>
      )}

      {game.links.length > 0 && (
        <div className="relative mt-auto flex flex-wrap gap-3 pt-7">
          {game.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noreferrer noopener"
              className="rounded-full border border-crust-600 px-4 py-2 text-sm font-bold text-cream-100 transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </article>
  );
}
