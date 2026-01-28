import React, { createContext, useContext, ReactNode } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Category, Item, InventoryStats } from '@/types/inventory';
import * as api from '@/lib/api';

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

export function InventoryProvider({ children }: { children: ReactNode }) {
  const queryClient = useQueryClient();

  // Queries
  const { data: categories = [] } = useQuery({
    queryKey: ['categories'],
    queryFn: api.fetchCategories,
  });

  const { data: items = [] } = useQuery({
    queryKey: ['items'],
    queryFn: api.fetchItems,
  });

  // Mutations
  const addCategoryMutation = useMutation({
    mutationFn: api.createCategory,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['categories'] });
    },
  });

  const deleteCategoryMutation = useMutation({
    mutationFn: api.deleteCategory,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['categories'] });
      queryClient.invalidateQueries({ queryKey: ['items'] });
    },
  });

  const addItemMutation = useMutation({
    mutationFn: api.createItem,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['items'] });
    },
  });

  const deleteItemMutation = useMutation({
    mutationFn: api.deleteItem,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['items'] });
    },
  });

  const updateItemMutation = useMutation({
    mutationFn: ({ id, updates }: { id: string; updates: Partial<Item> }) => 
      api.updateItem(id, updates),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['items'] });
    },
  });

  // Actions
  const addCategory = (category: Omit<Category, 'id' | 'createdAt'>) => {
    addCategoryMutation.mutate(category);
  };

  const deleteCategory = (id: string) => {
    deleteCategoryMutation.mutate(id);
  };

  const addItem = (item: Omit<Item, 'id' | 'createdAt'>) => {
    addItemMutation.mutate(item);
  };

  const updateItem = (id: string, updates: Partial<Item>) => {
    updateItemMutation.mutate({ id, updates });
  };

  const deleteItem = (id: string) => {
    deleteItemMutation.mutate(id);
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
