import { useState, useEffect, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { InventoryItem } from './types';

const ITEMS_KEY = '@shelfsnap/items';
const CATEGORIES_KEY = '@shelfsnap/categories';

const DEFAULT_CATEGORIES = [
  'Food',
  'Electronics',
  'Clothing',
  'Books',
  'Tools',
  'Medicine',
  'Furniture',
  'Kitchen',
  'Toys',
  'Other',
];

export function useInventory() {
  const [items, setItems] = useState<InventoryItem[]>([]);
  const [categories, setCategories] = useState<string[]>(DEFAULT_CATEGORIES);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = useCallback(async () => {
    try {
      const itemsJson = await AsyncStorage.getItem(ITEMS_KEY);
      const catsJson = await AsyncStorage.getItem(CATEGORIES_KEY);
      if (itemsJson) setItems(JSON.parse(itemsJson));
      if (catsJson) setCategories(JSON.parse(catsJson));
    } catch (e) {
      console.error('Failed to load inventory:', e);
    } finally {
      setLoading(false);
    }
  }, []);

  const persistItems = useCallback(async (newItems: InventoryItem[]) => {
    await AsyncStorage.setItem(ITEMS_KEY, JSON.stringify(newItems));
  }, []);

  const addItem = useCallback(
    async (item: Omit<InventoryItem, 'id'>) => {
      const newItem: InventoryItem = {
        ...item,
        id: Date.now().toString() + Math.random().toString(36).slice(2, 9),
        updatedAt: new Date().toISOString(),
      };
      const updated = [newItem, ...items];
      setItems(updated);
      await persistItems(updated);
    },
    [items, persistItems]
  );

  const updateItem = useCallback(
    async (id: string, changes: Partial<InventoryItem>) => {
      const updated = items.map((item) =>
        item.id === id
          ? { ...item, ...changes, updatedAt: new Date().toISOString() }
          : item
      );
      setItems(updated);
      await persistItems(updated);
    },
    [items, persistItems]
  );

  const deleteItem = useCallback(
    async (id: string) => {
      const updated = items.filter((item) => item.id !== id);
      setItems(updated);
      await persistItems(updated);
    },
    [items, persistItems]
  );

  const addCategory = useCallback(
    async (name: string) => {
      if (categories.includes(name)) return;
      const updated = [...categories, name];
      setCategories(updated);
      await AsyncStorage.setItem(CATEGORIES_KEY, JSON.stringify(updated));
    },
    [categories]
  );

  const deleteCategory = useCallback(
    async (name: string) => {
      const updated = categories.filter((c) => c !== name);
      setCategories(updated);
      await AsyncStorage.setItem(CATEGORIES_KEY, JSON.stringify(updated));
    },
    [categories]
  );

  const refresh = useCallback(async () => {
    await loadData();
  }, [loadData]);

  return {
    items,
    categories,
    loading,
    addItem,
    updateItem,
    deleteItem,
    addCategory,
    deleteCategory,
    refresh,
  };
}
