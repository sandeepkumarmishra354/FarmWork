/**
 * Site languages. English lives at the root (/farmers); every other language
 * gets its own prefix (/hi/farmers, /mr/farmers, /or/farmers). Each page is
 * written entirely in one language — copy is never mixed across languages.
 */
import { getPath } from '../utils/paths';

export const LANGS = ['en', 'hi', 'mr', 'or'] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = 'en';
export const OTHER_LANGS = LANGS.filter((l) => l !== DEFAULT_LANG) as Exclude<Lang, 'en'>[];

export const LANG_META: Record<Lang, { name: string; short: string; html: string; og: string }> = {
  en: { name: 'English', short: 'EN', html: 'en-IN', og: 'en_IN' },
  hi: { name: 'हिन्दी', short: 'हि', html: 'hi-IN', og: 'hi_IN' },
  mr: { name: 'मराठी', short: 'म', html: 'mr-IN', og: 'mr_IN' },
  or: { name: 'ଓଡ଼ିଆ', short: 'ଓ', html: 'or-IN', og: 'or_IN' },
};

/** Language from a URL's first path segment (after the site base). */
export function langFromUrl(url: URL): Lang {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const rest = url.pathname.slice(base.length);
  const seg = rest.split('/').filter(Boolean)[0];
  return (LANGS as readonly string[]).includes(seg) ? (seg as Lang) : DEFAULT_LANG;
}

/** Page path without the language prefix, e.g. /hi/farmers → /farmers. */
export function stripLang(url: URL): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const parts = url.pathname.slice(base.length).split('/').filter(Boolean);
  if (parts.length && (OTHER_LANGS as string[]).includes(parts[0])) parts.shift();
  return '/' + parts.join('/');
}

/** Adds the trailing slash the static host uses (/farmers → /farmers/), keeping ?query and #hash. */
export function withSlash(path: string): string {
  const m = path.match(/^([^?#]*)(.*)$/)!;
  const p = m[1].endsWith('/') ? m[1] : m[1] + '/';
  return p + m[2];
}

/** Language-aware path: localePath('hi', '/farmers') → /hi/farmers/. Keeps ?query and #hash. */
export function localePath(lang: Lang, path: string): string {
  const p = path.startsWith('/') ? path : '/' + path;
  return withSlash(lang === DEFAULT_LANG ? p : `/${lang}${p}`);
}

export function href(lang: Lang, path: string): string {
  return getPath(localePath(lang, path));
}

/** getStaticPaths for the /[lang]/… routes. */
export function langPaths() {
  return OTHER_LANGS.map((lang) => ({ params: { lang } }));
}
