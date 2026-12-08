import { getCollection, type CollectionEntry } from 'astro:content';

export type Fynd = CollectionEntry<'fynd'>;

export function isFyndActive(f: Fynd, now = new Date()): boolean {
  if (f.data.status === 'avslutad') return false;
  if (f.data.expires && f.data.expires.getTime() + 864e5 <= now.getTime()) return false;
  return true;
}

export const fyndLatest = (f: Fynd): Date => f.data.updated ?? f.data.published;

/** All published klubbfynd, active first and newest first. Never mixed into the free offers. */
export async function getFynd(): Promise<Fynd[]> {
  const all = await getCollection('fynd', (f) => !f.data.draft);
  return all.sort(
    (a, b) =>
      Number(isFyndActive(b)) - Number(isFyndActive(a)) || fyndLatest(b).getTime() - fyndLatest(a).getTime(),
  );
}

export const fyndPath = (f: Fynd) => `/fynd/${f.id}/`;

export function fyndOutbound(f: Fynd): { href: string; rel: string; sponsored: boolean } {
  const sponsored = Boolean(f.data.affiliate);
  return {
    href: f.data.affiliate ?? f.data.url,
    rel: sponsored ? 'sponsored nofollow noopener' : 'nofollow noopener',
    sponsored,
  };
}
