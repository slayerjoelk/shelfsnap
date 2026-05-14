import { useState } from 'react';
import {
  View,
  Text,
  Image,
  Pressable,
  ScrollView,
  Alert,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { FontAwesome } from '@expo/vector-icons';
import { useInventory } from '@/lib/useInventory';

export default function ItemDetailScreen() {
  const { id } = useLocalSearchParams();
  const { items, deleteItem, updateItem } = useInventory();
  const router = useRouter();
  const item = items.find((i) => i.id === id);

  const [quantity, setQuantity] = useState(item?.quantity || 1);

  if (!item) {
    return (
      <View className="flex-1 bg-slate-950 items-center justify-center">
        <FontAwesome name="warning" size={48} color="#334155" />
        <Text className="text-slate-500 mt-4">Item not found</Text>
      </View>
    );
  }

  const handleDelete = () => {
    Alert.alert('Delete Item', `Remove "${item.name}"?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          deleteItem(item.id);
          router.back();
        },
      },
    ]);
  };

  const adjustQty = (delta: number) => {
    const newQty = Math.max(0, quantity + delta);
    setQuantity(newQty);
    updateItem(item.id, { quantity: newQty });
  };

  return (
    <ScrollView className="flex-1 bg-slate-950">
      {item.imageUri && (
        <Image
          source={{ uri: item.imageUri }}
          className="w-full h-64 bg-slate-800"
          resizeMode="cover"
        />
      )}

      <View className="px-4 pt-6 pb-8">
        <View className="flex-row items-start justify-between">
          <View className="flex-1">
            <Text className="text-white text-2xl font-bold">{item.name}</Text>
            <View className="flex-row items-center mt-2">
              <View
                className="px-3 py-1 rounded-full"
                style={{
                  backgroundColor: getCategoryColor(item.category) + '25',
                }}
              >
                <Text
                  className="text-sm font-semibold"
                  style={{ color: getCategoryColor(item.category) }}
                >
                  {item.category}
                </Text>
              </View>
            </View>
          </View>
        </View>

        <View className="flex-row items-center mt-6 bg-slate-850 rounded-xl p-4 border border-slate-700/50">
          <Pressable
            onPress={() => adjustQty(-1)}
            className="w-10 h-10 bg-slate-800 rounded-lg items-center justify-center active:opacity-80"
          >
            <FontAwesome name="minus" size={16} color="#fff" />
          </Pressable>
          <Text className="text-white text-2xl font-bold flex-1 text-center">
            {quantity}
          </Text>
          <Pressable
            onPress={() => adjustQty(1)}
            className="w-10 h-10 bg-shelf-500 rounded-lg items-center justify-center active:opacity-80"
          >
            <FontAwesome name="plus" size={16} color="#fff" />
          </Pressable>
        </View>

        <View className="mt-6 space-y-3">
          {item.location && (
            <DetailRow icon="map-marker" label="Location" value={item.location} />
          )}
          {item.notes && (
            <DetailRow icon="sticky-note-o" label="Notes" value={item.notes} />
          )}
          <DetailRow
            icon="calendar"
            label="Added"
            value={new Date(item.createdAt).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric',
            })}
          />
        </View>

        <Pressable
          onPress={handleDelete}
          className="mt-8 bg-red-500/20 border border-red-500/30 py-4 rounded-xl items-center active:opacity-80"
        >
          <Text className="text-red-400 font-semibold">Delete Item</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

function DetailRow({
  icon,
  label,
  value,
}: {
  icon: string;
  label: string;
  value: string;
}) {
  return (
    <View className="flex-row items-center bg-slate-850 rounded-xl px-4 py-3 border border-slate-700/50">
      <FontAwesome name={icon as any} size={18} color="#64748b" />
      <View className="ml-3 flex-1">
        <Text className="text-slate-500 text-xs">{label}</Text>
        <Text className="text-white text-base">{value}</Text>
      </View>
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
