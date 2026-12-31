import { site } from '../site';
import type { Person } from './content';

const abs = (path: string) => new URL(path, import.meta.env.SITE).href;
const orgId = abs('/#organization');

/** Đoạn mở đầu của nội dung Markdown, cắt ở ranh giới từ, dùng làm mô tả trang. */
export function excerpt(markdown = '', max = 158) {
  const text = markdown
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/^#+ .*$/gm, '')
    .replace(/[*_`>\\]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (text.length <= max) return text;
  return `${text.slice(0, max - 1).replace(/\s+\S*$/, '').replace(/[\s,;:.–-]+$/, '')}…`;
}

export const organization = {
  '@type': 'ResearchOrganization',
  '@id': orgId,
  name: site.name,
  url: abs('/'),
  logo: abs('/icons/icon-512.png'),
  description: site.description,
  parentOrganization: { '@type': 'Organization', name: site.parent.name, url: site.parent.url },
  sameAs: [site.repo],
};
export const publisher = { '@type': 'ResearchOrganization', '@id': orgId, name: site.name, url: abs('/'), logo: abs('/icons/icon-512.png') };

export const website = {
  '@type': 'WebSite', '@id': abs('/#website'), name: site.name, url: abs('/'), inLanguage: 'en', publisher: { '@id': orgId },
};

export const breadcrumb = (...items: [label: string, path: string][]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [['Home', '/'], ...items].map(([name, path], i) => ({
    '@type': 'ListItem', position: i + 1, name, item: abs(path),
  })),
});

export const authorsLd = (people: Person[]) =>
  people.map((p) => ({ '@type': 'Person', name: p.name, ...(p.href && { url: abs(p.href) }) }));

/** Đọc một trường trong BibTeX, ví dụ author, booktitle hoặc pages. */
export const bibField = (bib: string, key: string) =>
  bib.match(new RegExp(`^\\s*${key}\\s*=\\s*\\{+(.*?)\\}+,?\\s*$`, 'm'))?.[1];
