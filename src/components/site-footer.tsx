import Image from "next/image";
import { navItems, site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-crust-800 px-5 py-12 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <Image
            src="/logo-mark.png"
            alt=""
            width={40}
            height={40}
            unoptimized
            className="h-10 w-10 rounded-full ring-1 ring-crust-700"
          />
          <div>
            <p className="font-display font-extrabold text-cream-100">
              {site.name}
            </p>
            <p className="text-sm text-cream-200/60">{site.tagline}</p>
          </div>
        </div>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-sm font-semibold text-cream-200/70 transition hover:text-banana-300"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={`mailto:${site.email}`}
                className="text-sm font-semibold text-cream-200/70 transition hover:text-banana-300"
              >
                Email
              </a>
            </li>
          </ul>
        </nav>
      </div>

      <p className="mx-auto mt-8 max-w-6xl text-sm text-cream-200/45">
        &copy; {new Date().getFullYear()} {site.name}. All games and artwork are
        the property of their respective creators.
      </p>
    </footer>
  );
}
