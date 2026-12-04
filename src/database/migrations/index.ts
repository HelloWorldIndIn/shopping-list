import type { SQLiteDatabase } from 'expo-sqlite';
import { migrateToV1 } from './001_initial_schema';

export async function runMigrations(db: SQLiteDatabase) {
  const result = await db.getFirstAsync<{ user_version: number }>(
    'PRAGMA user_version'
  );

  const currentVersion = result?.user_version ?? 0;

  if (currentVersion < 1) {
    await db.withTransactionAsync(async () => {
      await migrateToV1(db);
      await db.execAsync('PRAGMA user_version = 1');
    });
  }
}
