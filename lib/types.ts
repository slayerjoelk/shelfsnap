export interface InventoryItem {
  id: string;
  name: string;
  category: string;
  quantity: number;
  location?: string;
  notes?: string;
  imageUri?: string;
  createdAt: string;
  updatedAt?: string;
}

export interface Category {
  id: string;
  name: string;
  color: string;
  icon: string;
}

export type InventoryFilter = 'all' | string;
