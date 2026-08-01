"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { navItems, site } from "@/content/site";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the nav item for whichever section currently owns the viewport.
  useEffect(() => {
    const sections = navItems
      .map(({ href }) => document.getElementById(href.slice(1)))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const inView = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (inView) setActiveId(inView.target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "border-b border-crust-700/70 bg-crust-950/85 backdrop-blur-md"
          : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-5 py-3 sm:px-8">
        <a
          href="#top"
          className="group flex items-center gap-3 rounded-full py-1 pr-3"
        >
          {/* logo-mark.png is pre-rendered at 96px — exactly 2x its display
              size — so the image optimizer has nothing left to do. */}
          <Image
            src="/logo-mark.png"
            alt=""
            width={44}
            height={44}
            priority
            unoptimized
            className="h-11 w-11 rounded-full ring-2 ring-ember-500/40 transition group-hover:ring-banana-300/70"
          />
          <span className="font-display text-lg leading-tight font-extrabold tracking-tight text-cream-100 sm:text-xl">
            Team Banana Bread
          </span>
        </a>

        <nav className="ml-auto hidden items-center gap-1 md:flex">
          {navItems.map((item) => {
            const isActive = activeId === item.href.slice(1);
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? "true" : undefined}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                  isActive
                    ? "bg-ember-500/15 text-banana-300"
                    : "text-cream-200 hover:bg-crust-800 hover:text-cream-100"
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <a
            href={`mailto:${site.email}`}
            className="ml-2 rounded-full bg-ember-500 px-4 py-2 text-sm font-bold text-crust-950 transition hover:bg-ember-400"
          >
            Get in touch
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          className="ml-auto rounded-full border border-crust-700 p-2.5 text-cream-100 transition hover:border-ember-500 md:hidden"
        >
          <span className="sr-only">
            {menuOpen ? "Close menu" : "Open menu"}
          </span>
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
          >
            {menuOpen ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          className="border-t border-crust-800 bg-crust-950/95 px-5 py-3 backdrop-blur-md md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-xl px-3 py-3 text-base font-semibold text-cream-200 transition hover:bg-crust-800 hover:text-cream-100"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={`mailto:${site.email}`}
                onClick={() => setMenuOpen(false)}
                className="mt-1 block rounded-xl bg-ember-500 px-3 py-3 text-center text-base font-bold text-crust-950"
              >
                Get in touch
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
