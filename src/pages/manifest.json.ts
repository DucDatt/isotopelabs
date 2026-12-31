import { site } from '../site';

const png = (name: string, size: number, purpose = 'any') => ({
  src: `/icons/${name}.png`, sizes: `${size}x${size}`, type: 'image/png', purpose,
});

export const GET = () =>
  Response.json({
    id: '/',
    name: `${site.name}, ${site.parent.name}'s AI research lab`,
    short_name: site.name,
    description: site.description,
    lang: 'en',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    theme_color: '#0e43ca',
    background_color: '#ffffff',
    categories: ['education', 'science'],
    icons: [png('icon-192', 192), png('icon-512', 512), png('maskable-512', 512, 'maskable')],
    shortcuts: [
      { name: 'Research', url: '/research/' },
      { name: 'Posts', url: '/posts/' },
      { name: 'Announcements', url: '/announcements/' },
    ],
  });
