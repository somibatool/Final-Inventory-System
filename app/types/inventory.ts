export interface Category {
  id: string;
  name: string;
  description: string;
  createdAt: Date;
}

export interface Item {
  id: string;
  name: string;
  categoryId: string;
  quantity: number;
  price: number;
  createdAt: Date;
}

export interface InventoryStats {
  totalItems: number;
  totalCategories: number;
  lowStockItems: Item[];
  outOfStockItems: Item[];
  totalValue: number;
}
