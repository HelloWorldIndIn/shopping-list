import { getDatabase } from '../database';
import { generateId } from '../utils/id';
import type {
  CreateShoppingItemInput,
  ShoppingItem,
  UpdateShoppingItemInput,
} from '../types';

interface ShoppingItemRow {
  id: string;
  shopping_list_id: string;
  name: string;
  price_per_unit: string;
  price_unit: ShoppingItem['priceUnit'];
  quantity: string;
  purchase_unit: ShoppingItem['purchaseUnit'];
  is_purchased: number;
  created_at: string;
  updated_at: string;
}

function mapRow(row: ShoppingItemRow): ShoppingItem {
  return {
    id: row.id,
    shoppingListId: row.shopping_list_id,
    name: row.name,
    pricePerUnit: row.price_per_unit,
    priceUnit: row.price_unit,
    quantity: row.quantity,
    purchaseUnit: row.purchase_unit,
    isPurchased: row.is_purchased === 1,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export async function createShoppingItem(
  input: CreateShoppingItemInput
): Promise<ShoppingItem> {
  const db = await getDatabase();
  const now = new Date().toISOString();
  const id = generateId();

  await db.runAsync(
    `INSERT INTO shopping_items (
      id,
      shopping_list_id,
      name,
      price_per_unit,
      price_unit,
      quantity,
      purchase_unit,
      is_purchased,
      created_at,
      updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    id,
    input.shoppingListId,
    input.name.trim(),
    input.pricePerUnit,
    input.priceUnit,
    input.quantity,
    input.purchaseUnit,
    0,
    now,
    now
  );

  return {
    id,
    shoppingListId: input.shoppingListId,
    name: input.name.trim(),
    pricePerUnit: input.pricePerUnit,
    priceUnit: input.priceUnit,
    quantity: input.quantity,
    purchaseUnit: input.purchaseUnit,
    isPurchased: false,
    createdAt: now,
    updatedAt: now,
  };
}

export async function getItemsByShoppingListId(
  shoppingListId: string
): Promise<ShoppingItem[]> {
  const db = await getDatabase();

  const rows = await db.getAllAsync<ShoppingItemRow>(
    `SELECT * FROM shopping_items
     WHERE shopping_list_id = ?
     ORDER BY created_at DESC`,
    shoppingListId
  );

  return rows.map(mapRow);
}

export async function getShoppingItemById(
  id: string
): Promise<ShoppingItem | null> {
  const db = await getDatabase();

  const row = await db.getFirstAsync<ShoppingItemRow>(
    `SELECT * FROM shopping_items WHERE id = ?`,
    id
  );

  return row ? mapRow(row) : null;
}

export async function updateShoppingItem(
  id: string,
  input: UpdateShoppingItemInput
): Promise<void> {
  const db = await getDatabase();

  await db.runAsync(
    `UPDATE shopping_items
     SET name = ?,
         price_per_unit = ?,
         price_unit = ?,
         quantity = ?,
         purchase_unit = ?,
         updated_at = ?
     WHERE id = ?`,
    input.name.trim(),
    input.pricePerUnit,
    input.priceUnit,
    input.quantity,
    input.purchaseUnit,
    new Date().toISOString(),
    id
  );
}

export async function toggleShoppingItemPurchased(
  id: string
): Promise<void> {
  const db = await getDatabase();

  await db.runAsync(
    `UPDATE shopping_items
     SET is_purchased = CASE
       WHEN is_purchased = 1 THEN 0
       ELSE 1
     END,
     updated_at = ?
     WHERE id = ?`,
    new Date().toISOString(),
    id
  );
}

export async function deleteShoppingItem(id: string): Promise<void> {
  const db = await getDatabase();

  await db.runAsync(
    `DELETE FROM shopping_items WHERE id = ?`,
    id
  );
}
