# poob

poob has it for you.

This is the site for poob. The site never says what poob does.

## Stack

| Part | Choice |
|---|---|
| Framework | [Astro](https://astro.build) 7, static output |
| Styling | Tailwind CSS v4 with the `@tailwindcss/vite` plugin |
| Components | [shadcn-svelte](https://shadcn-svelte.com), added with its CLI, through `@astrojs/svelte` |
| Fonts | Inter Tight and Instrument Serif, self-hosted through the Astro Fonts API |
| Icons | `@lucide/svelte` |
| Campaign files | `satori` and `sharp`, at build time |
| Hosting | GitHub Pages, deployed by GitHub Actions |

Each button, badge, card, switch, accordion, input, label, separator, sheet and table is a shadcn-svelte component from `src/components/ui/`. Astro renders most of them to static HTML. Four parts need script in the browser and are Svelte islands (the `.svelte` files outside `ui/`): the mode switches, the FAQ accordion, the signup form and the menu for small screens. The theme button is a shadcn-svelte `Button` with a small inline script.

The FAQ answers and the mode switches need JavaScript. With scripts off, the questions show but do not open.

## Commands

You need Node 22.23.4 or later and pnpm 10.

| Command | Result |
|---|---|
| `pnpm install` | Installs the dependencies. |
| `pnpm dev` | Starts the dev server at `http://localhost:4321`. |
| `pnpm check` | Checks the types in each `.astro`, `.svelte` and `.ts` file. |
| `pnpm build` | Builds the site to `dist/`. |
| `pnpm preview` | Serves `dist/` locally. |

## Pages

| Path | Content |
|---|---|
| `/` | The home page. A full-viewport hero, then the sections of the style guide. |
| `/product/` | Four product rows, each with a picture. |
| `/customers/` | The logo row and six customer stories. |
| `/pricing/` | The plans, a comparison table and pricing questions. |
| `/faq/` | All the questions, in groups. |
| `/news/` | News posts. The badge in the home hero opens the newest post. |
| `/brand/` | The brand sheet: wordmark, color, type, lines, billboards and posters. No page links to it. |
| `/status/` | 99.99% poobtime. |
| `/careers/` | Stop hiring. Also, we're hiring. |
| `/404` | It's not here. It's on poob. |

Each page ends with the signup band (`#get`) and the footer. The layout adds them.

The brand page has no link from the header, the footer or the other pages, by decision of the owner. It is still built, at `/brand/`, and it is in the sitemap.

### News

A news post is a Markdown file in `src/content/news/`. The front matter has `title`, `summary`, `date` and `place`. The file name is the URL. `src/content.config.ts` has the schema.

### Motion

The style guide permits one animation: the switch. The owner then added these:

| Motion | Where |
|---|---|
| The load sequence: the badge, the headline words, the line, the buttons and the scroll cue come in one after the other. | Home hero |
| The scroll cue moves up and down. | Home hero |
| The hero text moves up and fades as the page scrolls. | Home hero |
| The logo row moves to the left without end. It stops on hover and on focus. | Home |
| The title, line and buttons fade up on load. | Other pages |
| A block fades up when it enters the viewport. | Below the fold, all pages |
| Pages cross-fade. | All pages |

All of it is CSS, in `src/styles/global.css`. Each animation starts from the visible state, so the page is complete when motion is off. With `prefers-reduced-motion`, nothing moves and the logo row is a static, centered row. The scroll effects and the page cross-fade run only in browsers that have them.

## Campaign kit

The build makes these files from the lines in `src/lib/creative.ts`. The text in each SVG is outlines, so the files need no font and print at each size.

| File | Size |
|---|---|
| `/kit/billboard-<slug>.svg` and `.png` | 48 × 14 ft billboard. Six lines. |
| `/kit/poster-<slug>.svg` and `.png` | 11 × 17 in poster. The QR code goes to the home page of the deployment. |
| `/kit/poob-wordmark-black.svg`, `/kit/poob-wordmark-oat.svg` | The wordmark. |
| `/kit/poob-mark.svg` | The mark: the on switch. |
| `/og.png` | The share image, 1200 × 630. |

To add a billboard and a poster, add one entry to `creatives` in `src/lib/creative.ts`.

The QR code contains the site URL of the build. Print the posters from the deployed site, not from a local build, unless the local build has the correct `SITE_URL`.

## Deploy

`.github/workflows/deploy.yml` builds and deploys the site on each push to `main`. It uses the official Astro action, `withastro/action`, which installs the dependencies, runs `pnpm run check && pnpm run build` and uploads `dist/`.

1. Push the repository to GitHub.
2. Open **Settings → Pages**. Set **Source** to **GitHub Actions**.
3. Push to `main`, or run the workflow by hand from the **Actions** tab.

The workflow reads the origin and the base path from the Pages settings and gives them to the build as `SITE_URL` and `BASE_PATH`. The same code is correct at `https://<user>.github.io/<repo>/` and on a custom domain. Without these variables, the build uses `https://poob.sh` and `/`.

The custom domain is `poob.sh`. It is set in **Settings → Pages → Custom domain**. No `CNAME` file is necessary with a GitHub Actions deploy. The DNS records for the domain are:

| Type | Host | Value |
|---|---|---|
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| CNAME | `www` | `abbyfluoroethane.github.io.` |

When the certificate is ready, set **Enforce HTTPS** in the same settings.

Each internal link goes through `href()` in `src/lib/url.ts`. Do not write a root-relative link by hand, or it breaks on a project path.

## Structure

```
src/
  assets/logos/    The logos for the "Trusted by teams at" row
  components/      Header, MobileNav, Footer, PageHero, Signup, LogoSet and more
  components/home/ The sections of the home page
  components/product/ The pictures on the product page
  components/ui/   The shadcn-svelte components
  content/news/    News posts, in Markdown
  data/site.ts     All other copy
  layouts/         The one layout: head, theme script, header, footer
  lib/creative.ts  Billboards, posters, share image, marks
  lib/url.ts       Links that respect the base path
  pages/           Pages and build-time file endpoints
  styles/          Theme tokens and the type scale
```

## shadcn-svelte

`components.json` holds the CLI settings. To add a component:

```sh
pnpm dlx shadcn-svelte@latest add <name>
```

The CLI writes the component source into `src/components/ui/`. The source is ours to change. These files have poob changes, each marked with a comment that starts with "poob change":

| Component | Change |
|---|---|
| `button` | `rounded-full`. Sizes of 44px and 52px. The `brand` and `ink` variants. |
| `badge` | `rounded-full`, 13px text. The `brand` variant. |
| `card` | A 1px border, no shadow, a 12px radius. The `featured` prop. `Card.Title` takes a heading `level`. |
| `switch` | The `lg` size, 92 × 52 px. The checked color is Runway. It moves in 150 ms. |
| `accordion` | Plus and minus icons. No open and close animation. |
| `input` | No ring classes. |
| `sheet` | A 44px close button. A flat overlay, no blur and no shadow. |

Do not run the CLI with `--overwrite` on these files, or the changes are lost. If you run `init` again, the CLI replaces the color values in `src/styles/global.css` with its defaults. Put the values from the style guide back.

The focus style is one global rule in `src/styles/global.css`: a 2px Runway outline. The components have no ring classes of their own.

## Brand rules

The full sheet is at `/brand/` (the page has no link from the site). The rules that code review must hold:

- Write "poob" in lowercase at all times, also at the start of a sentence.
- Do not say what poob does. If a line needs an answer, the answer is "poob has it for you."
- Write short sentences. End each one with a period. Do not use an exclamation mark or an emoji.
- Write a big number below 10 as a word: "Six", not "6". Prices and small text keep the numeral.
- Do not name real companies, real investors or real people on the site. The exceptions, by decision of the owner: the "Trusted by teams at" row shows real company logos (the files are in `src/assets/logos/`), and the customer stories name companies from that row. One story role is "Dario's Horse".
- Text on Runway (`#FF5A1F`) is always Founder Black (`#111110`).
- Use Runway in three places for each screen at most. Do not use gradients, glows or shadows.
- The switch moves in 150 ms. The other motion is in the list in "Motion" above. Do not add more without a decision of the owner.
- The signup form sends nothing. Do not add a backend, analytics or a mailing list.

## License

MIT. See `LICENSE`.
