import type { ReactNode } from "react";

export function SectionHeading({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className="max-w-2xl">
      <p className="font-display text-sm font-bold tracking-[0.22em] text-toasted uppercase">
        {eyebrow}
      </p>
      <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-cream-100 sm:text-5xl">
        {title}
      </h2>
      {children && (
        <p className="mt-5 text-lg leading-relaxed text-cream-200/85">
          {children}
        </p>
      )}
    </div>
  );
}
