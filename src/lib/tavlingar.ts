import { getCollection, type CollectionEntry } from 'astro:content';

export type Tavling = CollectionEntry<'tavlingar'>;

/** Open until the end of the last day to enter. */
export function isTavlingActive(t: Tavling, now = new Date()): boolean {
  if (t.data.status === 'avslutad') return false;
  return t.data.ends.getTime() + 864e5 > now.getTime();
}

export const tavlingLatest = (t: Tavling): Date => t.data.updated ?? t.data.published;

/** All published contests: open ones first, the one that ends soonest first; ended ones newest first. */
export async function getTavlingar(): Promise<Tavling[]> {
  const all = await getCollection('tavlingar', (t) => !t.data.draft);
  return all.sort((a, b) => {
    const aa = isTavlingActive(a);
    const ba = isTavlingActive(b);
    if (aa !== ba) return Number(ba) - Number(aa);
    return aa ? a.data.ends.getTime() - b.data.ends.getTime() : b.data.ends.getTime() - a.data.ends.getTime();
  });
}

export const tavlingPath = (t: Tavling) => `/tavlingar/${t.id}/`;

export function tavlingOutbound(t: Tavling): { href: string; rel: string; sponsored: boolean } {
  const sponsored = Boolean(t.data.affiliate);
  return {
    href: t.data.affiliate ?? t.data.url,
    rel: sponsored ? 'sponsored nofollow noopener' : 'nofollow noopener',
    sponsored,
  };
}
