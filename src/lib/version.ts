import { execSync } from 'node:child_process';

function fromGit() {
  try {
    return execSync('git rev-parse HEAD', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim();
  } catch {
    return '';
  }
}

export const commit = process.env.GIT_SHA || fromGit();
export const builtAt = new Date();
