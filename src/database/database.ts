import * as SQLite from 'expo-sqlite';

const DATABASE_NAME = 'shopping_list.db';

let databaseInstance: Promise<SQLite.SQLiteDatabase> | null = null;

export function getDatabase() {
  if (!databaseInstance) {
    databaseInstance = SQLite.openDatabaseAsync(DATABASE_NAME);
  }

  return databaseInstance;
}
