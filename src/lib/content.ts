import { getCollection, type CollectionEntry, type CollectionKey } from 'astro:content';
import { site } from '../site';

export const showSamples = import.meta.env.DEV || process.env.SHOW_SAMPLES === 'true';

async function visible<K extends CollectionKey>(key: K) {
  const all = (await getCollection(key)) as CollectionEntry<K>[];
  return all.filter((e) => showSamples || !(e.data as { sample: boolean }).sample);
}

const newest = (a: { data: { date: Date } }, b: { data: { date: Date } }) =>
  b.data.date.getTime() - a.data.date.getTime();

export const getMembers = async () =>
  (await visible('members')).sort(
    (a, b) => a.data.order - b.data.order || a.data.name.localeCompare(b.data.name, 'vi'),
  );
export const getPublications = async () => (await visible('publications')).sort(newest);
export const getPosts = async () => (await visible('posts')).sort(newest);
export const getHonors = async () => (await visible('honors')).sort(newest);
export const getAnnouncements = async () =>
  (await visible('announcements')).sort(
    (a, b) => Number(b.data.pinned) - Number(a.data.pinned) || newest(a, b),
  );
export const getAreas = async () =>
  (await visible('areas')).sort((a, b) => a.data.order - b.data.order);

export interface Person {
  name: string;
  href?: string;
}

/** Đổi "@id" thành thành viên thật. Sai id thì build dừng, để lỗi không lên website. */
export async function people(refs: string[], where: string): Promise<Person[]> {
  const all = await getCollection('members');
  return refs.map((ref) => {
    if (!ref.startsWith('@')) return { name: ref };
    const m = all.find((x) => x.id === ref.slice(1));
    if (!m) throw new Error(`${where}: không có thành viên "${ref}" trong content/members/`);
    const shown = showSamples || !m.data.sample;
    return { name: m.data.name, href: shown ? `/thanh-vien/${m.id}/` : undefined };
  });
}

/** Các công bố, bài viết và vinh danh gắn với một thành viên. */
export async function workOf(id: string) {
  const ref = `@${id}`;
  const [pubs, posts, honors] = await Promise.all([getPublications(), getPosts(), getHonors()]);
  return {
    pubs: pubs.filter((p) => p.data.authors.includes(ref)),
    posts: posts.filter((p) => p.data.authors.includes(ref)),
    honors: honors.filter((h) => h.data.recipients.includes(ref)),
  };
}

const dateFormat = new Intl.DateTimeFormat('vi-VN', {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
  timeZone: 'UTC',
});
export const formatDate = (d: Date) => dateFormat.format(d);
export const isoDate = (d: Date) => d.toISOString().slice(0, 10);

export const editUrl = (filePath?: string) =>
  `${site.repo}/edit/${site.branch}/${filePath ?? 'content'}`;

const ascii = (s: string) =>
  s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D');

export function bibtexOf(p: CollectionEntry<'publications'>, authors: Person[]) {
  if (p.data.bibtex) return p.data.bibtex.trim();
  const year = p.data.date.getUTCFullYear();
  const kind = { journal: 'article', conference: 'inproceedings', workshop: 'inproceedings', preprint: 'misc', thesis: 'mastersthesis' }[p.data.type];
  const venue = { journal: 'journal', conference: 'booktitle', workshop: 'booktitle', preprint: 'howpublished', thesis: 'school' }[p.data.type];
  const family = ascii(authors[0].name.split(' ')[0]).toLowerCase();
  const word = ascii(p.data.title.split(' ')[0]).toLowerCase().replace(/[^a-z0-9]/g, '');
  const fields = [
    ['title', `{${p.data.title}}`],
    ['author', authors.map((a) => a.name).join(' and ')],
    [venue, p.data.venue],
    ['year', String(year)],
    ...(p.data.doi ? [['doi', p.data.doi]] : []),
  ];
  return `@${kind}{${family}${year}${word},\n${fields.map(([k, v]) => `  ${k} = {${v}}`).join(',\n')}\n}`;
}
