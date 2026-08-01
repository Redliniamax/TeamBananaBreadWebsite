import { site, socialLinks } from "@/content/site";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

export function ContactSection() {
  return (
    <section
      id="contact"
      className="scroll-mt-24 border-t border-crust-800 px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="relative overflow-hidden rounded-card border border-crust-700 bg-gradient-to-br from-crust-850 to-crust-900 p-8 sm:p-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-28 -right-20 h-72 w-72 rounded-full bg-ember-600/20 blur-3xl"
            />

            <div className="relative grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
              <div>
                <SectionHeading eyebrow="Get in touch" title="Say hello">
                  Press, publishing, collaborations, or just want to tell us
                  something about a build — the inbox is open.
                </SectionHeading>

                <a
                  href={`mailto:${site.email}`}
                  className="mt-8 inline-block rounded-full bg-ember-500 px-7 py-3.5 font-display text-base font-bold text-crust-950 shadow-lg shadow-ember-600/25 transition hover:-translate-y-0.5 hover:bg-ember-400"
                >
                  {site.email}
                </a>
              </div>

              <div className="lg:pt-2">
                <h3 className="font-display text-xl font-extrabold text-cream-100">
                  Follow the studio
                </h3>
                <p className="mt-2 text-cream-200/75">
                  Devlogs, playtest calls and release news land here first.
                </p>

                <ul className="mt-6 flex flex-wrap gap-3">
                  {socialLinks.map((link) =>
                    link.href ? (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="inline-block rounded-full border border-crust-600 px-5 py-2.5 font-semibold text-cream-100 transition hover:-translate-y-0.5 hover:border-banana-300 hover:text-banana-300"
                        >
                          {link.label}
                        </a>
                      </li>
                    ) : (
                      <li key={link.label}>
                        {/* No URL configured yet — shown as a muted, inert chip. */}
                        <span
                          className="inline-block cursor-default rounded-full border border-dashed border-crust-700 px-5 py-2.5 font-semibold text-cream-200/40"
                          title="Link coming soon"
                        >
                          {link.label}
                          <span className="sr-only"> — link coming soon</span>
                        </span>
                      </li>
                    ),
                  )}
                </ul>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
