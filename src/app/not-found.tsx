import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <main
      id="main"
      className="mx-auto flex max-w-2xl flex-1 flex-col items-center justify-center px-5 py-28 text-center"
    >
      <p className="font-display text-sm font-bold tracking-[0.22em] text-toasted uppercase">
        Error 404
      </p>
      <h1 className="mt-4 font-display text-5xl font-extrabold tracking-tight text-cream-100 sm:text-6xl">
        This slice is missing.
      </h1>
      <p className="mt-5 text-lg text-cream-200/85">
        The page you were looking for isn&rsquo;t here. It may have moved, or it
        may never have made it out of the oven.
      </p>
      <Link
        href="/"
        className="mt-9 rounded-full bg-ember-500 px-7 py-3.5 font-display text-base font-bold text-crust-950 transition hover:-translate-y-0.5 hover:bg-ember-400"
      >
        Back to the studio
      </Link>
    </main>
  );
}
