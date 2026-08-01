# teambananabread.com

The website for **Team Banana Bread**, an independent game studio.

Built with [Next.js 16](https://nextjs.org) (App Router, Turbopack), React 19,
TypeScript and Tailwind CSS v4. Every route is statically prerendered.

---

## Running locally

```bash
npm install
```

```bash
npm run dev
```

Then open <http://localhost:3000>.

| Script          | What it does                                   |
| --------------- | ---------------------------------------------- |
| `npm run dev`   | Dev server with hot reload                     |
| `npm run build` | Production build (all routes prerendered)      |
| `npm start`     | Serve the production build locally             |
| `npx eslint .`  | Lint (Next 16 removed the `next lint` command) |

---

## Editing the content

You should not need to touch a component to update the site.

### `src/content/site.ts`

Studio name, tagline, description, contact email, nav items, social links and
the three "how we work" blurbs.

**Social links start empty.** Any entry with `href: ""` renders as a muted,
non-clickable chip so the site never links somewhere that doesn't exist yet.
Fill in the URL and it becomes a real link automatically:

```ts
export const socialLinks: SocialLink[] = [
  { label: "itch.io", href: "https://teambananabread.itch.io" }, // now clickable
  { label: "Steam", href: "" }, // still shown as "coming soon"
];
```

### `src/content/games.ts`

One entry per game. Add, remove or reorder freely — the grid and the social
share image both follow this array.

> ⚠️ **The game copy in this file is placeholder text.** Claude had no
> information about Quasar Keep, Grassroots or Netherkin, so rather than invent
> genres and plot details the descriptions are deliberately vague and the `tags`
> arrays are empty. **Replace them before launch.** There is a fully filled-in
> example at the bottom of the file showing the intended shape.

Each game supports:

| Field         | Notes                                                       |
| ------------- | ----------------------------------------------------------- |
| `title`       | Displayed name                                               |
| `status`      | `In development` / `Prototype` / `Coming soon` / `Released`  |
| `tagline`     | One-line hook under the title                                |
| `description` | Two or three sentences of body copy                          |
| `tags`        | Genre chips — an empty array hides the row entirely          |
| `accent`      | Hex colour for that card, sampled from the logo's fruit      |
| `links`       | Store / devlog buttons — an empty array hides the row        |

---

## Before you launch

- [ ] Replace the placeholder game copy in `src/content/games.ts`
- [ ] Add the real social URLs in `src/content/site.ts`
- [ ] Confirm the contact address (`hello@teambananabread.com`) actually exists
- [ ] Consider adding a screenshot or key art per game

---

## Design notes

The palette is sampled from the studio logo and lives in the `@theme` block at
the top of `src/app/globals.css`:

| Token           | Colour    | Used for                 |
| --------------- | --------- | ------------------------ |
| `crust-950`     | `#140904` | Page background          |
| `ember-500`     | `#f26a1f` | Primary buttons, accents |
| `toast-400`     | `#f9a63f` | Gradient midtone         |
| `banana-300`    | `#ffd75e` | Highlights, focus rings  |
| `cream-100`     | `#f8e6cc` | Body text                |
| `blueberry-500` | `#4a86dd` | Quasar Keep accent       |
| `leaf-500`      | `#8bc34a` | Grassroots accent        |
| `berry-500`     | `#d1332e` | Netherkin accent         |

Type is [Baloo 2](https://fonts.google.com/specimen/Baloo+2) for display and
[Nunito Sans](https://fonts.google.com/specimen/Nunito+Sans) for body copy, both
self-hosted automatically by `next/font`.

Accessibility: skip-to-content link, visible focus rings, semantic landmarks,
and all scroll animations disabled under `prefers-reduced-motion`.

### Generated assets

Three assets are derived from `public/logo.webp`:

| File                     | Size    | Purpose                        |
| ------------------------ | ------- | ------------------------------ |
| `src/app/icon.png`       | 192×192 | Favicon                        |
| `src/app/apple-icon.png` | 180×180 | iOS home-screen icon           |
| `public/logo-mark.png`   | 96×96   | Header and footer logo         |

`logo-mark.png` is rendered at exactly 2× its display size and used with
`unoptimized`, so the small marks skip the image optimizer entirely rather than
round-tripping a 50 KB source to produce a 40px thumbnail.

To regenerate all three after changing the logo:

```bash
node -e "const s=require('sharp');const p={compressionLevel:9,palette:true};Promise.all([s('public/logo.webp').resize(192,192).png(p).toFile('src/app/icon.png'),s('public/logo.webp').resize(180,180).png().toFile('src/app/apple-icon.png'),s('public/logo.webp').resize(96,96).png(p).toFile('public/logo-mark.png')]).then(()=>console.log('done'))"
```

The social share card at `src/app/opengraph-image.tsx` is rendered at build time
and needs no manual step.

---

## Deploying to Vercel

The repo is a stock Next.js app, so Vercel needs no special configuration — no
`vercel.json`, no build overrides.

1. Go to [vercel.com/new](https://vercel.com/new) and import
   `Redliniamax/TeamBananaBreadWebsite`.
2. Vercel auto-detects Next.js. Leave the build command, output directory and
   install command at their defaults.
3. Deploy.

Every push to `main` then ships to production, and every pull request gets its
own preview URL.

### Pointing teambananabread.com at it

In the Vercel project: **Settings → Domains → Add**, enter
`teambananabread.com`, and add `www.teambananabread.com` too (Vercel will offer
to redirect one to the other).

Then at your domain registrar, set the records Vercel shows you — usually:

| Type    | Name  | Value                  |
| ------- | ----- | ---------------------- |
| `A`     | `@`   | `76.76.21.21`          |
| `CNAME` | `www` | `cname.vercel-dns.com` |

Vercel provisions the TLS certificate once DNS resolves. Confirm the exact
values in the dashboard rather than copying these blindly — Vercel occasionally
changes them.

> `site.url` in `src/content/site.ts` is used for canonical URLs, the sitemap
> and Open Graph tags. It is already set to `https://teambananabread.com`, so it
> will be correct as soon as the domain is attached.
