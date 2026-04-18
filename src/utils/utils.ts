import { getConfig } from '../config/config';
import fs from 'fs';

const config = getConfig();

export async function checkLockfile(): Promise<boolean> {
  try {
    const lockPath = config.lockFileName ?? './.lock';
    await fs.promises.access(lockPath);
    return true;
  } catch {
    return false;
  }
}

export async function createLockfile(): Promise<void> {
  try {
    const lockPath = config.lockFileName ?? './.lock';
    await fs.promises.writeFile(lockPath, `${Date.now()}`);
  } catch (e) {
    console.error('Failed to create lockfile:', e);
    throw e;
  }
}

export async function deleteLockfile(): Promise<void> {
  try {
    const lockPath = config.lockFileName ?? './.lock';
    await fs.promises.unlink(lockPath);
  } catch (e) {
    if ((e as NodeJS.ErrnoException).code !== 'ENOENT') {
      console.error('Failed to delete lockfile:', e);
    }
  }
}
