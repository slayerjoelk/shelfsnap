import { useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  Pressable,
  TextInput,
  Image,
  RefreshControl,
} from 'react-native';
import { useRouter } from 'expo-router';
import { FontAwesome } from '@expo/vector-icons';
import { useInventory } from '@/lib/useInventory';
import { InventoryItem } from '@/lib/types';

export default function InventoryScreen() {
  const [search, setSearch] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const { items, loading, refresh } = useInventory();
  const router = useRouter();

  const filtered = items.filter(
    (item) =>
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.category.toLowerCase().includes(search.toLowerCase())
  );

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await refresh();
    setRefreshing(false);
  }, [refresh]);

  const renderItem = ({ item }: { item: InventoryItem }) => (
    <Pressable
      onPress={() => router.push(`/item/${item.id}`)}
      className="mx-4 mb-3 bg-slate-850 rounded-2xl overflow-hidden border border-slate-700/50 active:opacity-80"
    >
      <View className="flex-row items-center p-4">
        {item.imageUri ? (
          <Image
            source={{ uri: item.imageUri }}
            className="w-16 h-16 rounded-xl bg-slate-800"
          />
        ) : (
          <View className="w-16 h-16 rounded-xl bg-slate-800 items-center justify-center">
            <FontAwesome name="cube" size={24} color="#64748b" />
          </View>
        )}
        <View className="ml-4 flex-1">
          <Text className="text-white text-base font-semibold">{item.name}</Text>
          <View className="flex-row items-center mt-1">
            <View
              className="px-2 py-0.5 rounded-full"
              style={{
                backgroundColor: getCategoryColor(item.category) + '30',
              }}
            >
              <Text
                className="text-xs font-medium"
                style={{ color: getCategoryColor(item.category) }}
              >
                {item.category}
              </Text>
            </View>
            <Text className="text-slate-400 text-xs ml-2">
              Qty: {item.quantity}
            </Text>
          </View>
          {item.location && (
            <Text className="text-slate-500 text-xs mt-1">
              📍 {item.location}
            </Text>
          )}
        </View>
        <FontAwesome name="chevron-right" size={16} color="#475569" />
      </View>
    </Pressable>
  );

  return (
    <View className="flex-1 bg-slate-950">
      {/* Search Bar */}
      <View className="px-4 pt-4 pb-2">
        <View className="flex-row items-center bg-slate-850 rounded-xl px-4 py-3 border border-slate-700/50">
          <FontAwesome name="search" size={18} color="#64748b" />
          <TextInput
            placeholder="Search items..."
            placeholderTextColor="#64748b"
            value={search}
            onChangeText={setSearch}
            className="flex-1 ml-3 text-white text-base"
          />
          {search.length > 0 && (
            <Pressable onPress={() => setSearch('')}>
              <FontAwesome name="times-circle" size={18} color="#64748b" />
            </Pressable>
          )}
        </View>
      </View>

      {/* Stats */}
      <View className="px-4 pb-3">
        <View className="flex-row bg-slate-850 rounded-xl p-3 border border-slate-700/50">
          <View className="flex-1 items-center">
            <Text className="text-shelf-400 text-2xl font-bold">{items.length}</Text>
            <Text className="text-slate-400 text-xs">Total Items</Text>
          </View>
          <View className="w-px bg-slate-700" />
          <View className="flex-1 items-center">
            <Text className="text-amber-400 text-2xl font-bold">
              {new Set(items.map((i) => i.category)).size}
            </Text>
            <Text className="text-slate-400 text-xs">Categories</Text>
          </View>
        </View>
      </View>

      {/* List */}
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#22c55e" />
        }
        ListEmptyComponent={
          <View className="items-center justify-center py-20">
            <FontAwesome name="inbox" size={48} color="#334155" />
            <Text className="text-slate-500 mt-4 text-base">
              {search ? 'No matches found' : 'No items yet'}
            </Text>
            <Text className="text-slate-600 mt-1 text-sm">
              Tap + to scan your first item
            </Text>
          </View>
        }
        contentContainerStyle={{ paddingBottom: 100 }}
      />

      {/* FAB */}
      <Pressable
        onPress={() => router.push('/scan')}
        className="absolute bottom-6 right-6 w-14 h-14 bg-shelf-500 rounded-full items-center justify-center shadow-lg shadow-shelf-500/30 active:scale-95"
      >
        <FontAwesome name="plus" size={24} color="#fff" />
      </Pressable>
    </View>
  );
}

function getCategoryColor(category: string): string {
  const colors: Record<string, string> = {
    Food: '#f59e0b',
    Electronics: '#3b82f6',
    Clothing: '#ec4899',
    Books: '#8b5cf6',
    Tools: '#6b7280',
    Medicine: '#ef4444',
    Furniture: '#a16207',
    Kitchen: '#14b8a6',
    Toys: '#f97316',
    Other: '#64748b',
  };
  return colors[category] || '#64748b';
}
