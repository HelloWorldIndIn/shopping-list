import { getDatabase } from './database';
import { runMigrations } from './migrations';

let initializationPromise: Promise<void> | null = null;

export function initializeDatabase(): Promise<void> {
  if (!initializationPromise) {
    initializationPromise = (async () => {
      const db = await getDatabase();

      await db.execAsync('PRAGMA foreign_keys = ON;');

      await runMigrations(db);
    })().catch((error) => {
      initializationPromise = null;
      throw error;
    });
  }

  return initializationPromise;
}

export { getDatabase };
