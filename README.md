# Golden Destiny Nursery & Primary Schools

The school website. Static HTML and CSS, built with Astro. No database, no CMS,
no server to patch.

## Running it

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # writes static files to dist/
npm run preview  # serve the built site locally
```

Node 20 or newer.

## Why this stack

- **Astro** because the site is content, not an application. Pages are `.astro`
  files: HTML with a small frontmatter block. Components are shared, output is
  static HTML, and the browser downloads almost no JavaScript.
- **The image pipeline is the main reason.** Real school photographs arrive as
  5–10 MB camera files. Astro converts every one to WebP/AVIF at several widths
  and writes the `srcset`, so a phone on mobile data gets a 400 px file and a
  laptop gets a 1200 px one. Doing that by hand for 12 photos across 8 pages is
  the sort of job that rots.
- **No CMS** because the school's IT office is the only editor. Content is in
  the repository, changes go through `git`, and a push rebuilds the site. There
  is no admin login to secure and nothing to back up except the repo.
- **Hand-written CSS**, deliberately. No Tailwind, no component library. The
  design is specific to this school, so it should not look like a template.

## Where things live

```
src/
  data/
    site.ts        School name, motto, phones, EMIS number, address, map pin, navigation
    photos.ts      Photo imports, alt text and captions
    events.ts      News and events, newest first
  assets/
    photos/        The photographs (originals straight from the camera)
    crest-official.png   The school badge, background removed
  components/      Header, Footer, Plate (a captioned figure)
  layouts/Base.astro   <head>, fonts, JSON-LD, header and footer
  pages/           One file per page
  styles/site.css  The whole design system, in one file
```

## Editing

**Phone numbers, EMIS number, address, motto** — `src/data/site.ts`. Used in the
header, footer, contact page and structured data at once.

**The map pin** — `site.location` in the same file. Latitude and longitude feed
the map on the contact page, the "Get directions" link, the footer address and
the structured data. Change them in one place and all four follow.

**A news item** — add an object to the top of `events` in `src/data/events.ts`:

```ts
{
  date: '2026-12-04',
  title: 'End of term assembly',
  summary: 'One or two sentences for the list.',
  body: 'The longer paragraph. Optional.',
  photo: photos.primaryGroup, // optional, from photos.ts
}
```

**A photograph** — drop the file into `src/assets/photos/`, import it at the top
of `src/data/photos.ts`, and add an entry with real alt text and a short caption.
Astro handles resizing and format conversion at build time.

**Copy** — the page files read like the page they produce. Change the text there.

## Photography notes

- Accepted: JPEG, PNG, WebP. **Convert HEIC and RAW first**, Astro does not read
  them:
  ```bash
  magick input.heic -auto-orient -colorspace sRGB output.jpg
  ```
- Keep the camera originals somewhere else (Drive, an external disk). Only the
  working copies belong in the repo, and there is no need to commit 12 MP files.
- Alt text describes what is happening, not "image of". It is what a blind
  parent hears, and what Google indexes.
- **The official crest** is `src/assets/crest-official.png`, made from the badge
  the school supplied with its white background removed. It drives the header,
  the favicon and the `logo` in structured data. Do not regenerate it from the
  old roll-up banner crop.
- **The swimming pool photograph was deliberately left out of the site.** Minors
  in swimwear on a public page needs explicit, specific parental consent; it is
  not worth the risk. It is still in `Pictures/Camera` if the school decides
  otherwise in writing.

## Deploying

Cloudflare Pages, free tier, commercial use allowed:

- Build command: `npm run build`
- Output directory: `dist`
- Node version: 20 or 22
- Every push to `main` rebuilds.

Point the domain at Cloudflare, enable "Always use HTTPS", and set the canonical
`site` in `astro.config.mjs` to the real domain before launch.

The contact page embeds Google Maps. It is the only third-party request on the
site: the fonts are self-hosted. The iframe is lazy-loaded and sits below the
fold, and both the "Get directions" and "Open in Google Maps" links work without
it.

## Before launch — open items

1. **A true aerial view** is still missing. The two exterior photographs the
   school sent are used as the closest available establishing shots: one in the
   home hero and one on the About page, both also in the gallery. Lesson-in-
   progress photographs are still needed too.
2. **The November event is a placeholder.** Title, summary and body were written
   from the photographs. Confirm what the event actually was.
3. **The map pin** is the coordinate the school supplied. Confirm it marks the
   gate and that "Nsaggu, Entebbe" is the wording the school uses.
4. **Email.** No address is published. Add one when the school has a mailbox
   that is actually read.
5. **Fees and term dates** are intentionally not published. The pages tell
   parents to call. If the school wants them online, put them in `site.ts` so
   they can be updated in one place.
6. **Class ages** (3–4, 4–5, 5–6) are the usual Ugandan pattern, not confirmed
   by the school. Check them.
7. **Child photography consent.** Confirm the school has written consent for
   every child shown, and remove any child on request.
8. **Domain.** `.com` is the cheap default. `.ac.ug` needs accreditation papers
   and is slow to obtain; do not block launch on it.
