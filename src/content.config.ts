import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { illustrationNames } from './lib/illustrations';

/** Var erbjudandet kontrollerades: företagets sajt, företagets app eller företagets eget inlägg i sociala medier. */
const checkedVia = ['sajt', 'app', 'socialt'] as const;

const categorySlugs = [
  'foraldrar',
  'skonhet',
  'mat-dryck',
  'halsa',
  'hem',
  'djur',
  'tjanster',
  'ovrigt',
] as const;

const offerTypes = ['gratisprov', 'startpaket', 'provperiod', 'medlemsgava', 'gratis'] as const;

const erbjudanden = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/erbjudanden' }),
  schema: z.object({
    title: z.string(),
    /** Shorter title for Google (max ~55 characters). Falls back to title. */
    seoTitle: z.string().optional(),
    /** Drawing from src/illustrations/. Defaults by type (provperiod, startpaket) or category. */
    illustration: z.enum(illustrationNames).optional(),
    /** Meta description, ideally 120–160 characters. */
    description: z.string(),
    brand: z.string(),
    category: z.enum(categorySlugs),
    type: z.enum(offerTypes).default('gratisprov'),
    /** The official page where the reader claims the offer. */
    url: z.string().url(),
    /**
     * Affiliate/tracking link to the same offer (Adtraction, Awin, …). When set,
     * the button uses it and the page is marked as containing an ad link.
     * Added by hand; the daily routine never sets or changes it.
     */
    affiliate: z.string().url().optional(),
    /** Short notes on what is required, e.g. "Kräver medlemskap". */
    requirements: z.array(z.string()).default([]),
    /** Shipping cost in SEK. 0 means truly free, 'tillkommer' when the amount is unknown. */
    shipping: z.union([z.number(), z.literal('tillkommer')]).default(0),
    published: z.coerce.date(),
    updated: z.coerce.date().optional(),
    /** Last date someone (or the bot) confirmed the offer still works. */
    checked: z.coerce.date().optional(),
    /** Where it was verified: the company's own site (default), its app, or its own social media post. */
    checkedVia: z.enum(checkedVia).default('sajt'),
    expires: z.coerce.date().optional(),
    status: z.enum(['aktiv', 'avslutad']).default('aktiv'),
    featured: z.boolean().default(false),
    /** Theme pages the offer belongs on, e.g. fodelsedag for /gratis-pa-fodelsedagen/. */
    themes: z.array(z.enum(['fodelsedag', 'student', 'pensionar'])).default([]),
    /** Bot-found offers start as drafts and are published when reviewed. */
    draft: z.boolean().default(false),
    /** Where the bot found the tip. Not shown publicly. */
    source: z.string().optional(),
  }),
});

const blogg = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blogg' }),
  schema: z.object({
    title: z.string(),
    /** Shorter title for Google (max ~55 characters). Falls back to title. */
    seoTitle: z.string().optional(),
    /** Guides: the address under /guide/ (no date, so it can be updated year after year). */
    urlSlug: z.string().regex(/^[a-z0-9-]+$/).optional(),
    /** Drawing from src/illustrations/. Defaults to the post's category. */
    illustration: z.enum(illustrationNames).optional(),
    description: z.string(),
    published: z.coerce.date(),
    updated: z.coerce.date().optional(),
    category: z.enum(categorySlugs).optional(),
    /** "dagens" = daily post about new finds, "guide" = evergreen guide. */
    kind: z.enum(['dagens', 'guide']).default('guide'),
    /** Offer slugs (filenames in erbjudanden) shown as cards under the post. */
    offers: z.array(z.string()).default([]),
    /** Slug of one of our own products (site.config.ts) to show after the text. */
    product: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

/**
 * Klubbfynd: medlemsrabatter, födelsedagserbjudanden och gåvor vid köp. De kräver ett köp och hålls därför
 * helt åtskilda från gratiserbjudandena (egen samling, egna sidor under /fynd/).
 */
const fyndKinds = ['valkomstrabatt', 'medlemsrabatt', 'fodelsedag', 'gava-vid-kop', 'cashback', 'kupong'] as const;

const fynd = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/fynd' }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string().optional(),
    illustration: z.enum(illustrationNames).optional(),
    description: z.string(),
    brand: z.string(),
    category: z.enum(categorySlugs),
    kind: z.enum(fyndKinds),
    /** The value in a few words, e.g. "20 % på valfri produkt". Shown on the card. */
    value: z.string(),
    /** What you have to buy, e.g. "Köp av en produkt" or "Köp för minst 300 kr". */
    purchase: z.string(),
    /** The club you join, e.g. "KICKS Club (gratis)". */
    club: z.string().optional(),
    url: z.string().url(),
    /** Added by hand; the daily routine never sets or changes it. */
    affiliate: z.string().url().optional(),
    requirements: z.array(z.string()).default([]),
    published: z.coerce.date(),
    updated: z.coerce.date().optional(),
    checked: z.coerce.date().optional(),
    /** Where it was verified: the company's own site (default), its app, or its own social media post. */
    checkedVia: z.enum(checkedVia).default('sajt'),
    expires: z.coerce.date().optional(),
    status: z.enum(['aktiv', 'avslutad']).default('aktiv'),
    draft: z.boolean().default(false),
    source: z.string().optional(),
  }),
});

/**
 * Tävlingar: gratis att delta i, men du får bara något om du vinner. Egen samling och egna sidor under
 * /tavlingar/, blandas aldrig in bland gratiserbjudandena. Lotterier som kostar pengar tas inte med.
 */
const tavlingEntries = ['formular', 'sociala-medier', 'kvitto', 'app', 'spel'] as const;

const tavlingar = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/tavlingar' }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string().optional(),
    illustration: z.enum(illustrationNames).optional(),
    description: z.string(),
    brand: z.string(),
    category: z.enum(categorySlugs),
    /** The prize in a few words, e.g. "Ett presentkort på 5 000 kr". Shown on the card. */
    prize: z.string(),
    /** How many win, e.g. "10 vinnare" or "En vinnare per vecka". */
    winners: z.string().optional(),
    entry: z.enum(tavlingEntries),
    /** What you have to buy, if anything. Most contests should not need it. */
    purchase: z.string().optional(),
    url: z.string().url(),
    /** The full rules (villkor), when the company publishes them separately. */
    rules: z.string().url().optional(),
    /** Added by hand; the daily routine never sets or changes it. */
    affiliate: z.string().url().optional(),
    requirements: z.array(z.string()).default([]),
    published: z.coerce.date(),
    updated: z.coerce.date().optional(),
    checked: z.coerce.date().optional(),
    checkedVia: z.enum(checkedVia).default('sajt'),
    /** Last day to enter. Required: a contest without an end date is not published. */
    ends: z.coerce.date(),
    status: z.enum(['aktiv', 'avslutad']).default('aktiv'),
    draft: z.boolean().default(false),
    source: z.string().optional(),
  }),
});

export const collections = { erbjudanden, blogg, fynd, tavlingar };
