# Private preview on Cloudflare Pages

Goal: the draft site at a `*.pages.dev` address that only Aravind can open. Free throughout.

## What Aravind does (needs his own accounts)

1. Connect GitHub in Claude Duet, so the code can go to a private repository.
2. Make a free account at cloudflare.com (no domain needed).

## Repository

- GitHub repository `Premiumphotographyportfoliowebsite` (public, by choice), branch `astro-site`. The old May code stays on `main`.
- Every push to `astro-site` rebuilds the preview. `vercel.json` stops the old Vercel project building it.

## Cloudflare Pages settings

1. Workers & Pages > Create > Pages > Connect to Git. Install Cloudflare's GitHub app on the
   `Premiumphotographyportfoliowebsite` repository only, then pick it.
2. Project name: `aravindbala` (gives `aravindbala.pages.dev` if free).
3. Production branch: `astro-site`. Framework preset: Astro. Build command: `npm run build`.
   Output directory: `dist`. Environment variable `NODE_VERSION` = `22`.
4. Leave `PUBLIC_ALLOW_INDEXING` unset, so every page stays `noindex` and `robots.txt` stays closed.
5. Save and deploy. The first build takes a couple of minutes.

The address is open to anyone who has it from the first deploy until the lock below is on.
It holds placeholder photos and copy only, and search engines are told to stay away.

## Lock it to Aravind (Cloudflare Access, free plan)

1. In the Pages project: Settings > General > Enable access policy. This locks preview links.
2. Select Manage on that policy. Under Access > Applications, open the project and select Configure.
3. Under Public hostname, delete the `*` from Subdomain and save, so the main `pages.dev` address is covered.
   If it errors, change the Application name and save again.
4. Back in the Pages project, Settings > General > Enable access policy again, so previews are locked too.
5. Check there are two Access applications: one for `aravindbala.pages.dev`, one for previews.
6. Make sure the policy allows only Aravind's own email. Opening the site then asks for a one-time code sent to it.

If Cloudflare asks for a payment card to turn on the Zero Trust free plan, stop there: that is a separate decision.

Source for these steps: developers.cloudflare.com, Pages docs "Preview deployments" and "Known issues", read 11 Dec 2026.

## Password lock (in use)

The preview is locked with a password instead of Cloudflare Access, because Access asks for a card.
The lock is in `functions/_middleware.js`. It reads the password from a Cloudflare secret:

1. Cloudflare dashboard > Workers & Pages > aravindbala > Settings > Variables and Secrets.
2. Add a variable of type **Secret** named `PREVIEW_PASSWORD` for Production, with a password you choose.
3. Redeploy (Deployments > latest deployment > Retry deployment) so the new secret takes effect.

With no password set, every page shows a locked notice. Visitors who enter the password stay signed in for 30 days on that browser.
To make the site public later, delete `functions/_middleware.js`.
