import { builtAt, commit } from '../lib/version';

export const GET = () => Response.json({ commit, builtAt: builtAt.toISOString() });
