import { studioValues } from "@/content/site";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

export function StudioSection() {
  return (
    <section
      id="studio"
      className="scroll-mt-24 border-t border-crust-800 px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading eyebrow="The studio" title="Who we are">
            Team Banana Bread is a group of independent game developers. We fund
            our own work, set our own deadlines, and ship when a game is
            genuinely ready rather than when a calendar says so.
          </SectionHeading>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {studioValues.map((value, index) => (
            <Reveal key={value.title} delay={index * 110}>
              <div className="h-full rounded-card border border-crust-800 bg-crust-900/50 p-7">
                <div
                  aria-hidden="true"
                  className="h-1.5 w-12 rounded-full bg-ember-500"
                />
                <h3 className="mt-5 font-display text-2xl font-extrabold text-cream-100">
                  {value.title}
                </h3>
                <p className="mt-3 leading-relaxed text-cream-200/85">
                  {value.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
