export type MeasurementUnit =
  | 'kg'
  | 'g'
  | 'mg'
  | 'L'
  | 'mL'
  | 'piece'
  | 'dozen'
  | 'pack';

export interface ShoppingItem {
  id: string;
  shoppingListId: string;
  name: string;
  pricePerUnit: string;
  priceUnit: MeasurementUnit;
  quantity: string;
  purchaseUnit: MeasurementUnit;
  isPurchased: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateShoppingItemInput {
  shoppingListId: string;
  name: string;
  pricePerUnit: string;
  priceUnit: MeasurementUnit;
  quantity: string;
  purchaseUnit: MeasurementUnit;
}

export interface UpdateShoppingItemInput {
  name: string;
  pricePerUnit: string;
  priceUnit: MeasurementUnit;
  quantity: string;
  purchaseUnit: MeasurementUnit;
}
