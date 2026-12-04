import { initializeDatabase } from './index';

import {
  createShoppingList,
  getAllShoppingLists,
  deleteShoppingList,
} from '../repositories/shopping-list.repository';

import {
  createShoppingItem,
  getItemsByShoppingListId,
} from '../repositories/shopping-item.repository';

export async function runDatabaseSmokeTest() {
  await initializeDatabase();

  // 1. Create a list
  const list = await createShoppingList('Database Test');

  // 2. Create an item
  await createShoppingItem({
    shoppingListId: list.id,
    name: 'Rice',
    pricePerUnit: '60',
    priceUnit: 'kg',
    quantity: '500',
    purchaseUnit: 'g',
  });

  // 3. Read the lists
  const lists = await getAllShoppingLists();

  // 4. Read the items
  const items = await getItemsByShoppingListId(list.id);

  console.log('Lists:', lists);
  console.log('Items:', items);

  if (items.length !== 1 || items[0].name !== 'Rice') {
    throw new Error('Shopping item creation or retrieval failed.');
  }

  // 5. Delete the list
  await deleteShoppingList(list.id);

  // 6. Verify cascade deletion
  const remainingItems = await getItemsByShoppingListId(list.id);

  if (remainingItems.length !== 0) {
    throw new Error('Cascade deletion failed.');
  }

  console.log('Database smoke test passed!');
}
