import source from '../sw.js?raw';
import { builtAt, commit } from '../lib/version';

export const GET = () =>
  new Response(source.replace('__VERSION__', commit || String(builtAt.getTime())), {
    headers: { 'Content-Type': 'text/javascript' },
  });
