import { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  Pressable,
  TextInput,
  Alert,
} from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { useInventory } from '@/lib/useInventory';
import { Category } from '@/lib/types';

const DEFAULT_CATEGORIES: Category[] = [
  { id: '1', name: 'Food', color: '#f59e0b', icon: 'cutlery' },
  { id: '2', name: 'Electronics', color: '#3b82f6', icon: 'plug' },
  { id: '3', name: 'Clothing', color: '#ec4899', icon: 'shopping-bag' },
  { id: '4', name: 'Books', color: '#8b5cf6', icon: 'book' },
  { id: '5', name: 'Tools', color: '#6b7280', icon: 'wrench' },
  { id: '6', name: 'Medicine', color: '#ef4444', icon: 'medkit' },
  { id: '7', name: 'Furniture', color: '#a16207', icon: 'bed' },
  { id: '8', name: 'Kitchen', color: '#14b8a6', icon: 'coffee' },
  { id: '9', name: 'Toys', color: '#f97316', icon: 'gamepad' },
  { id: '10', name: 'Other', color: '#64748b', icon: 'question-circle' },
];

export default function CategoriesScreen() {
  const [newCategory, setNewCategory] = useState('');
  const { items, addCategory, deleteCategory } = useInventory();
  const [categories, setCategories] = useState(DEFAULT_CATEGORIES);

  const handleAdd = () => {
    if (!newCategory.trim()) return;
    const cat: Category = {
      id: Date.now().toString(),
      name: newCategory.trim(),
      color: '#22c55e',
      icon: 'tag',
    };
    setCategories([...categories, cat]);
    addCategory(cat.name);
    setNewCategory('');
  };

  const handleDelete = (id: string, name: string) => {
    const hasItems = items.some((i) => i.category === name);
    if (hasItems) {
      Alert.alert('Cannot Delete', `Move or delete items in "${name}" first.`);
      return;
    }
    setCategories(categories.filter((c) => c.id !== id));
    deleteCategory(name);
  };

  const getCount = (name: string) => items.filter((i) => i.category === name).length;

  return (
    <View className="flex-1 bg-slate-950">
      {/* Add Category */}
      <View className="px-4 pt-4 pb-2">
        <View className="flex-row items-center bg-slate-850 rounded-xl px-4 py-3 border border-slate-700/50">
          <TextInput
            placeholder="New category name..."
            placeholderTextColor="#64748b"
            value={newCategory}
            onChangeText={setNewCategory}
            onSubmitEditing={handleAdd}
            className="flex-1 text-white text-base"
          />
          <Pressable
            onPress={handleAdd}
            className="ml-2 w-8 h-8 bg-shelf-500 rounded-lg items-center justify-center active:opacity-80"
          >
            <FontAwesome name="plus" size={16} color="#fff" />
          </Pressable>
        </View>
      </View>

      <FlatList
        data={categories}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 16 }}
        renderItem={({ item }) => (
          <View className="flex-row items-center bg-slate-850 rounded-xl p-4 mb-3 border border-slate-700/50">
            <View
              className="w-10 h-10 rounded-lg items-center justify-center"
              style={{ backgroundColor: item.color + '20' }}
            >
              <FontAwesome name={item.icon as any} size={18} color={item.color} />
            </View>
            <View className="ml-3 flex-1">
              <Text className="text-white text-base font-semibold">{item.name}</Text>
              <Text className="text-slate-500 text-sm">{getCount(item.name)} items</Text>
            </View>
            <Pressable
              onPress={() => handleDelete(item.id, item.name)}
              className="w-8 h-8 items-center justify-center"
            >
              <FontAwesome name="trash-o" size={18} color="#ef4444" />
            </Pressable>
          </View>
        )}
      />
    </View>
  );
}
