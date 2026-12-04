import type { SQLiteDatabase } from 'expo-sqlite';

export async function migrateToV1(db: SQLiteDatabase) {
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS shopping_lists (
      id TEXT PRIMARY KEY NOT NULL,
      name TEXT NOT NULL,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS shopping_items (
      id TEXT PRIMARY KEY NOT NULL,
      shopping_list_id TEXT NOT NULL,
      name TEXT NOT NULL,
      price_per_unit TEXT NOT NULL,
      price_unit TEXT NOT NULL,
      quantity TEXT NOT NULL,
      purchase_unit TEXT NOT NULL,
      is_purchased INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,

      FOREIGN KEY (shopping_list_id)
        REFERENCES shopping_lists(id)
        ON DELETE CASCADE
    );

    CREATE INDEX IF NOT EXISTS
      idx_shopping_items_list_id
    ON shopping_items(shopping_list_id);
  `);
}
