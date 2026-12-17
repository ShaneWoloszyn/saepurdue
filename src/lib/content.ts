// Loads the JSON in /content and applies the placeholder rule:
// any value containing "[TODO" counts as missing and is never rendered.
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import type { ImageMetadata } from 'astro';

import site from '../../content/config/site.json';
import season from '../../content/config/season.json';
import forms from '../../content/config/forms.json';
import instagram from '../../content/config/instagram.json';
import members from '../../content/config/members.json';
import giving from '../../content/config/giving.json';

export { site, season, forms, instagram, members, giving };

/** True when a value is real content (not empty, not a [TODO] placeholder). */
export function ok(v: unknown): boolean {
  if (v === null || v === undefined) return false;
  if (typeof v === 'string') return v.trim() !== '' && !v.includes('[TODO');
  if (Array.isArray(v)) return v.length > 0;
  return true;
}

/** True when every listed key of obj is real content. */
export function filled<T extends Record<string, unknown>>(obj: T, keys: (keyof T)[]): boolean {
  return keys.every((k) => ok(obj[k]));
}

/** Keeps only items whose listed keys are all real content. */
export function keep<T extends Record<string, unknown>>(list: T[] | undefined, keys: (keyof T)[]): T[] {
  return (list ?? []).filter((item) => filled(item, keys));
}

// ---------- Dates (Indiana time) ----------
const TZ = 'America/Indiana/Indianapolis';
export function todayISO(now = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' }).format(now);
}
export const isoDate = (s: unknown) => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s);
export function inWindow(w: { start?: string; end?: string }, today = todayISO()): boolean {
  return isoDate(w.start) && isoDate(w.end) && w.start! <= today && today <= w.end!;
}
export function notPast(end: unknown, today = todayISO()): boolean {
  return isoDate(end) && today <= (end as string);
}
export function formatDate(iso: string, opts: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric', year: 'numeric' }): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return iso;
  const [y, m, d] = iso.split('-').map(Number);
  return new Intl.DateTimeFormat('en-US', { ...opts, timeZone: 'UTC' }).format(new Date(Date.UTC(y, m - 1, d)));
}

// ---------- Season: CTA and rush banner ----------
export type Cta = { label: string; href: string; start?: string; end?: string };
const ctaWindows = (season.ctas as Cta[]).filter((c) => filled(c, ['label', 'href', 'start', 'end']));

/** Windows the browser re-checks, so an old build never shows an expired CTA. */
export const ctaConfig = { windows: ctaWindows, fallback: season.defaultCta as Cta };

export function currentCta(today = todayISO()): Cta {
  return ctaWindows.find((c) => inWindow(c, today)) ?? (season.defaultCta as Cta);
}

export type Banner = { text: string; linkLabel: string; href: string; start: string; end: string };
export function currentBanner(today = todayISO()): Banner | undefined {
  return (season.rushBanners as Banner[])
    .filter((b) => filled(b, ['text', 'linkLabel', 'href', 'start', 'end']))
    .find((b) => inWindow(b, today));
}

export function rushDates(today = todayISO()) {
  const r = season.rushDates;
  if (!ok(r.term) || !notPast(r.end, today)) return undefined;
  const events = keep(r.events as Record<string, string>[], ['date', 'title']).filter((e) => isoDate(e.date) && notPast(isoDate(e.endDate) ? e.endDate : e.date, today));
  return events.length ? { term: r.term, events } : undefined;
}

// ---------- Forms ----------
export type FormKey = keyof Omit<typeof forms, '_help'>;
export type FormConf = { provider: string; url: string; note?: string; buttonLabel?: string };
const PROVIDERS = ['tally', 'google', 'formspree', 'netlify', 'url'];
/** A form is live only when its provider is set and (except Netlify) its URL is real. */
export function formLive(key: FormKey): FormConf | undefined {
  const f = forms[key] as FormConf;
  if (!f || !PROVIDERS.includes(f.provider)) return undefined;
  if (f.provider !== 'netlify' && !(ok(f.url) && /^https:\/\//.test(f.url))) return undefined;
  return f;
}

// ---------- Members ----------
export const memberLinks = (members.links as { label: string; url: string }[]).filter(
  (l) => ok(l.label) && ok(l.url) && /^https:\/\//.test(l.url),
);

// ---------- Files and images ----------
/** True when a file exists under /public (so we never link to a missing PDF). */
export function publicFileExists(rel: string): boolean {
  return existsSync(join(process.cwd(), 'public', rel));
}

const images = import.meta.glob<{ default: ImageMetadata }>('/assets/**/*.{jpg,jpeg,png,webp,avif}', { eager: true });
/** Looks up an image in /assets by its path relative to /assets, e.g. "photos/lodge-stone.jpg". */
export function asset(rel: string): ImageMetadata | undefined {
  return images[`/assets/${rel.replace(/^\/+/, '').replace(/^assets\//, '')}`]?.default;
}
export function mustAsset(rel: string): ImageMetadata {
  const img = asset(rel);
  if (!img) throw new Error(`Image not found in /assets: ${rel}`);
  return img;
}

export const year = () => Number(todayISO().slice(0, 4));
export const yearsSinceFounding = () => year() - 1893;

/** Address as one line, skipping placeholder parts. */
export function addressLine(): string {
  const a = site.address;
  const cityLine = [a.city, [a.state, ok(a.zip) ? a.zip : ''].filter(Boolean).join(' ')].filter(Boolean).join(', ');
  return `${a.street}, ${cityLine}`;
}

export function mailto(email: string) {
  return `mailto:${email}`;
}
