import { getCollection, type CollectionEntry } from 'astro:content';

export type Session = CollectionEntry<'sessions'>;
export type SessionImage = Session['data']['images'][number];

export const typeLabel = { editorial: 'Editorial portrait', family: 'Family' } as const;

// Editorial first, then family. Newest first within each group.
export async function getSessions(): Promise<Session[]> {
  const all = await getCollection('sessions', ({ data }) => !data.draft);
  const rank = { editorial: 0, family: 1 } as const;
  return all.sort((a, b) => rank[a.data.type] - rank[b.data.type] || b.data.date.getTime() - a.data.date.getTime());
}

export async function getPosts() {
  const all = await getCollection('journal', ({ data }) => !data.draft);
  return all.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

// The Journal stays out of the menu until there are 3 posts.
export const JOURNAL_MIN_POSTS = 3;
export async function journalVisible() {
  return (await getPosts()).length >= JOURNAL_MIN_POSTS;
}

export type Row = { kind: 'full'; a: SessionImage } | { kind: 'pair'; a: SessionImage; b: SessionImage } | { kind: 'single'; a: SessionImage };

// Landscape frames run full width. Portrait frames sit in pairs.
// A portrait left without a partner sits alone at a narrower width.
export function layoutRows(images: SessionImage[]): Row[] {
  const rows: Row[] = [];
  let pending: SessionImage | null = null;
  for (const img of images) {
    const landscape = img.src.width >= img.src.height;
    if (landscape) {
      if (pending) { rows.push({ kind: 'single', a: pending }); pending = null; }
      rows.push({ kind: 'full', a: img });
    } else if (pending) {
      rows.push({ kind: 'pair', a: pending, b: img });
      pending = null;
    } else {
      pending = img;
    }
  }
  if (pending) rows.push({ kind: 'single', a: pending });
  return rows;
}

export function pad(n: number) {
  return String(n).padStart(2, '0');
}
