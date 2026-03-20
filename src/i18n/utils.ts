import { ui } from './ui';

export type Lang = 'zh' | 'en';

export const defaultLang: Lang = 'zh';

export const getLangFromUrl = (pathname: string): Lang => {
  return pathname.startsWith('/en') ? 'en' : 'zh';
};

export const withLangPath = (lang: Lang, pathname: string): string => {
  const clean = pathname.split('?')[0].split('#')[0] || '/';
  const hasTrailing = clean.endsWith('/') && clean !== '/';
  let base = clean;

  if (base === '/en') {
    base = '/';
  } else if (base.startsWith('/en/')) {
    base = base.slice(3);
  }

  if (!base.startsWith('/')) {
    base = `/${base}`;
  }

  if (base === '') {
    base = '/';
  }

  const target = lang === 'en' ? (base === '/' ? '/en' : `/en${base}`) : base;

  if (hasTrailing && !target.endsWith('/')) {
    return `${target}/`;
  }

  return target || '/';
};

export const t = (lang: Lang, key: string): string => {
  const keys = key.split('.');
  let value: unknown = ui[lang];

  for (const k of keys) {
    if (value && typeof value === 'object' && k in value) {
      value = (value as Record<string, unknown>)[k];
    } else {
      return '';
    }
  }

  return typeof value === 'string' ? value : '';
};
