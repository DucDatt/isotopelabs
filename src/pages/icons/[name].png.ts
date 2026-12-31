import { readFile } from 'node:fs/promises';
import sharp from 'sharp';
import type { APIContext } from 'astro';

// Vẽ các icon PNG từ favicon.svg khi build, để chỉ phải sửa một file.
// `pad` là phần lề: icon maskable bị hệ điều hành cắt viền nên nhân vật phải nằm gọn trong vùng an toàn.
const icons = {
  'icon-96': { size: 96, pad: 0 },
  'icon-192': { size: 192, pad: 0 },
  'icon-512': { size: 512, pad: 0 },
  'maskable-512': { size: 512, pad: 0.17, background: '#dce4fb' },
  'apple-touch-icon': { size: 180, pad: 0.1, background: '#dce4fb' },
} as const;

export const getStaticPaths = () => Object.keys(icons).map((name) => ({ params: { name } }));

export async function GET({ params }: APIContext) {
  const icon = icons[params.name as keyof typeof icons];
  const background = 'background' in icon ? icon.background : { r: 0, g: 0, b: 0, alpha: 0 };
  const inner = Math.round(icon.size * (1 - 2 * icon.pad));
  const face = await sharp(await readFile('public/favicon.svg'), { density: 300 }).resize(inner, inner).png().toBuffer();
  const png = await sharp({ create: { width: icon.size, height: icon.size, channels: 4, background } })
    .composite([{ input: face, gravity: 'centre' }])
    .png()
    .toBuffer();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
}
