# Aravind Bala Photography: website

A static portfolio site built with [Astro](https://astro.build). Private draft, December 2026.
It follows the site brief (7 Oct 2026) and the go-to-market plan (12 Oct 2026); where they differ,
the go-to-market plan wins (no events, prices shown, no budget field, Families group).

## Run it

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # writes dist/
npm run check     # type and content checks
```

Node 22 or newer.

## Pages

| Address | What it is |
| --- | --- |
| `/` | Full-screen hero, name, link to sessions |
| `/sessions/` | Editorial portraits, then Families. Hover preview on desktop, swipe strip on touch |
| `/sessions/<name>/` | One session: intro, then images in full-width and paired rows |
| `/about/` | Short bio and portrait |
| `/services/` | Editorial ($500) and Family ($350) with inclusions |
| `/enquiry/` | Enquiry form (Web3Forms) |
| `/privacy/` | What the site collects |
| `/journal/` | Built, but hidden from the menu until there are 3 posts |

Text that changes often lives in `src/site.config.ts` (name, tagline, area, prices, inclusions, turnaround).
Sessions are folders of images and a short `index.md`: see `ADDING-A-SESSION.md`.

## Settings

See `.env.example`. All three are optional.

- `PUBLIC_WEB3FORMS_KEY`: the form emails each enquiry through Web3Forms (free plan: 250 a month).
  Create the key at web3forms.com with the address enquiries should go to.
- `PUBLIC_GA_ID`: Google Analytics 4. Page views are sent on every page change, and a
  `generate_lead` event when an enquiry sends.
- `PUBLIC_ALLOW_INDEXING`: leave `false` until launch. While false, every page carries
  `noindex` and `robots.txt` disallows everything.

## Hosting on Cloudflare Pages (free)

1. Push this folder to a private GitHub repository.
2. In Cloudflare, Workers & Pages > Create > Pages > Connect to Git, and pick the repository.
3. Framework preset: Astro. Build command `npm run build`. Output directory `dist`.
4. Add the settings above under Environment variables.
5. Before launch, put the `*.pages.dev` address behind Cloudflare Access (Zero Trust, free for
   up to 50 users) so only invited people can open it.
6. At launch: add the custom domain, set `PUBLIC_ALLOW_INDEXING=true`, remove Access, redeploy.

## Still placeholders

Marked `PLACEHOLDER` in the code. Each needs a decision before launch.

- Touch previews: swipe strip under each session name (`src/components/SessionList.astro`). Coming back to this later.
- Family session image count: about 10 (`src/site.config.ts`). No session length is shown, by choice.
- Photos: Hero and About images, and all four sessions (`src/assets/`, `src/content/sessions/`)
- Domain: `aravindbala.com.au` registered by Aravind on GoDaddy (15 Dec 2026). DNS runs on Cloudflare (free plan); the apex and `www` are custom domains on the Pages project and still show the password lock.
- Enquiry form delivery: needs `PUBLIC_WEB3FORMS_KEY` (or another way to receive enquiries)

Settled on 15 Dec 2026: wordmark ARAVIND BALA, Archivo typeface, the bottom bar phone menu,
required form fields (name, email, session type, message; date and location optional),
and turnaround left blank (the line is hidden while it is empty).
