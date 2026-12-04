import { getDatabase } from '../database';
import { generateId } from '../utils/id';
import type { ShoppingList } from '../types';

interface ShoppingListRow {
  id: string;
  name: string;
  created_at: string;
  updated_at: string;
}

function mapRow(row: ShoppingListRow): ShoppingList {
  return {
    id: row.id,
    name: row.name,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export async function createShoppingList(
  name: string
): Promise<ShoppingList> {
  const db = await getDatabase();
  const now = new Date().toISOString();
  const id = generateId();

  await db.runAsync(
    `INSERT INTO shopping_lists (id, name, created_at, updated_at)
    VALUES (?, ?, ?, ?)`,
    id,
    name.trim(),
    now,
    now
  );

  return {
    id,
    name: name.trim(),
    createdAt: now,
    updatedAt: now,
  };
}

export async function getAllShoppingLists(): Promise<ShoppingList[]> {
  const db = await getDatabase();

  const rows = await db.getAllAsync<ShoppingListRow>(
    `SELECT * FROM shopping_lists ORDER BY created_at DESC`
  );

  return rows.map(mapRow);
}

export async function getShoppingListById(
  id: string
): Promise<ShoppingList | null> {
  const db = await getDatabase();

  const row = await db.getFirstAsync<ShoppingListRow>(
    `SELECT * FROM shopping_lists WHERE id = ?`,
    id
  );

  return row ? mapRow(row) : null;
}

export async function updateShoppingList(
  id: string,
  name: string
): Promise<void> {
  const db = await getDatabase();

  await db.runAsync(
    `UPDATE shopping_lists
     SET name = ?, updated_at = ?
     WHERE id = ?`,
    name.trim(),
    new Date().toISOString(),
    id
  );
}

export async function deleteShoppingList(id: string): Promise<void> {
  const db = await getDatabase();

  await db.runAsync(
    `DELETE FROM shopping_lists WHERE id = ?`,
    id
  );
}
