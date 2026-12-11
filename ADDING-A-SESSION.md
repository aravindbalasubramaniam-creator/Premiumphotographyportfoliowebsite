# Adding a session

Each session is one folder in `src/content/sessions/`. The folder name becomes the address,
so `src/content/sessions/mia-studio/` shows at `/sessions/mia-studio/`.

1. Export 8 to 15 JPEGs from Lightroom at about 2400 px on the long edge, sRGB, quality 80 to 85.
   Name them in the order they should appear: `01.jpg`, `02.jpg` and so on.
2. Make a folder with a short lower-case name, words joined by hyphens, and put the JPEGs in it.
3. Add an `index.md` file to the folder:

   ```md
   ---
   title: Mia, ceramicist
   type: editorial          # editorial or family
   date: 2027-01-20
   location: Marrickville, Sydney
   intro: Two or three sentences that set up the session: who it is, where it was made, and what the pictures are about.
   images:
     - src: ./01.jpg
       alt: Mia at her wheel, hands in wet clay, window light from the left.
     - src: ./02.jpg
       alt: Close crop of glazed cups drying on a timber shelf.
   ---
   ```

   Every image needs an `alt` line that says what is in the picture, in plain words.
4. Run `npm run build`. If anything is wrong (a missing file, a missing alt, fewer than 8 or more than 15 images)
   the build stops and names the problem.
5. Commit and push. Cloudflare Pages rebuilds the site on its own.

## How the layout works

- Landscape pictures run full width.
- Portrait pictures sit side by side in pairs, in the order you list them.
- A portrait left without a partner sits alone, a little narrower.
- Editorial sessions list before family ones; newest first within each.

To hide a session without deleting it, add `draft: true` to its `index.md`.

## Removing the placeholders

The four `placeholder-*` folders are stand-ins. Delete each one as real sessions replace it.
The launch plan is to go live with at least four real sessions.

## Journal

Posts go in `src/content/journal/` as single `.md` files with `title`, `date` and `summary`
(and optionally `cover` and `coverAlt`). The Journal link stays out of the menu until there are three posts.
