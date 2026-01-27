import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Category, Item, InventoryStats } from '@/types/inventory';

interface InventoryContextType {
  categories: Category[];
  items: Item[];
  addCategory: (category: Omit<Category, 'id' | 'createdAt'>) => void;
  deleteCategory: (id: string) => void;
  addItem: (item: Omit<Item, 'id' | 'createdAt'>) => void;
  updateItem: (id: string, updates: Partial<Item>) => void;
  deleteItem: (id: string) => void;
  getStats: () => InventoryStats;
  getCategoryName: (categoryId: string) => string;
}

const InventoryContext = createContext<InventoryContextType | undefined>(undefined);

const STORAGE_KEYS = {
  CATEGORIES: 'inventory_categories',
  ITEMS: 'inventory_items',
};

export function InventoryProvider({ children }: { children: ReactNode }) {
  const [categories, setCategories] = useState<Category[]>(() => {
    const stored = localStorage.getItem(STORAGE_KEYS.CATEGORIES);
    return stored ? JSON.parse(stored) : [];
  });

  const [items, setItems] = useState<Item[]>(() => {
    const stored = localStorage.getItem(STORAGE_KEYS.ITEMS);
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(categories));
  }, [categories]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ITEMS, JSON.stringify(items));
  }, [items]);

  const addCategory = (category: Omit<Category, 'id' | 'createdAt'>) => {
    const newCategory: Category = {
      ...category,
      id: crypto.randomUUID(),
      createdAt: new Date(),
    };
    setCategories(prev => [...prev, newCategory]);
  };

  const deleteCategory = (id: string) => {
    setCategories(prev => prev.filter(c => c.id !== id));
    setItems(prev => prev.filter(i => i.categoryId !== id));
  };

  const addItem = (item: Omit<Item, 'id' | 'createdAt'>) => {
    const newItem: Item = {
      ...item,
      id: crypto.randomUUID(),
      createdAt: new Date(),
    };
    setItems(prev => [...prev, newItem]);
  };

  const updateItem = (id: string, updates: Partial<Item>) => {
    setItems(prev => prev.map(item => 
      item.id === id ? { ...item, ...updates } : item
    ));
  };

  const deleteItem = (id: string) => {
    setItems(prev => prev.filter(i => i.id !== id));
  };

  const getCategoryName = (categoryId: string) => {
    const category = categories.find(c => c.id === categoryId);
    return category?.name || 'Unknown';
  };

  const getStats = (): InventoryStats => {
    const lowStockItems = items.filter(item => item.quantity > 0 && item.quantity <= 10);
    const outOfStockItems = items.filter(item => item.quantity === 0);
    const totalValue = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    return {
      totalItems: items.length,
      totalCategories: categories.length,
      lowStockItems,
      outOfStockItems,
      totalValue,
    };
  };

  return (
    <InventoryContext.Provider value={{
      categories,
      items,
      addCategory,
      deleteCategory,
      addItem,
      updateItem,
      deleteItem,
      getStats,
      getCategoryName,
    }}>
      {children}
    </InventoryContext.Provider>
  );
}

export function useInventory() {
  const context = useContext(InventoryContext);
  if (context === undefined) {
    throw new Error('useInventory must be used within an InventoryProvider');
  }
  return context;
}
