import { View, Text, Pressable, Switch, Linking, Alert } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { useState } from 'react';
import { useInventory } from '@/lib/useInventory';
import { exportToCSV } from '@/lib/export';
import { initRevenueCat, restorePurchases } from '@/lib/revenuecat';

export default function SettingsScreen() {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(true);

  return (
    <View className="flex-1 bg-slate-950">
      <View className="px-4 pt-6">
        <Text className="text-slate-400 text-sm font-semibold mb-3 px-1">PREFERENCES</Text>

        <View className="bg-slate-850 rounded-xl border border-slate-700/50">
          <SettingRow
            icon="bell"
            iconColor="#f59e0b"
            label="Expiry Alerts"
            right={
              <Switch
                value={notifications}
                onValueChange={setNotifications}
                trackColor={{ false: '#334155', true: '#22c55e' }}
              />
            }
          />
          <View className="h-px bg-slate-700 mx-4" />
          <SettingRow
            icon="moon-o"
            iconColor="#8b5cf6"
            label="Dark Mode"
            right={
              <Switch
                value={darkMode}
                onValueChange={setDarkMode}
                trackColor={{ false: '#334155', true: '#22c55e' }}
              />
            }
          />
        </View>

        <Text className="text-slate-400 text-sm font-semibold mb-3 px-1 mt-6">DATA</Text>

        <View className="bg-slate-850 rounded-xl border border-slate-700/50">
          <Pressable
            onPress={() => Linking.openURL('https://shelfsnap.app/export')}
            className="flex-row items-center px-4 py-4 active:opacity-70"
          >
            <FontAwesome name="download" size={20} color="#3b82f6" />
            <Text className="text-white text-base ml-3 flex-1">Export Data (CSV)</Text>
            <FontAwesome name="chevron-right" size={14} color="#475569" />
          </Pressable>
          <View className="h-px bg-slate-700 mx-4" />
          <Pressable
            onPress={() => Linking.openURL('https://shelfsnap.app/privacy')}
            className="flex-row items-center px-4 py-4 active:opacity-70"
          >
            <FontAwesome name="shield" size={20} color="#22c55e" />
            <Text className="text-white text-base ml-3 flex-1">Privacy Policy</Text>
            <FontAwesome name="chevron-right" size={14} color="#475569" />
          </Pressable>
        </View>

        <Text className="text-slate-400 text-sm font-semibold mb-3 px-1 mt-6">ABOUT</Text>

        <View className="bg-slate-850 rounded-xl border border-slate-700/50 px-4 py-4">
          <View className="flex-row items-center">
            <FontAwesome name="cube" size={24} color="#22c55e" />
            <View className="ml-3">
              <Text className="text-white text-base font-semibold">ShelfSnap</Text>
              <Text className="text-slate-500 text-sm">Version 1.0.0 &#183; Privacy-First Inventory</Text>
            </View>
          </View>
        </View>

        <View className="items-center mt-8">
          <Text className="text-slate-600 text-xs">© 2026 ShelfSnap. All data stays on your device.</Text>
        </View>
      </View>
    </View>
  );
}

function SettingRow({
  icon,
  iconColor,
  label,
  right,
}: {
  icon: string;
  iconColor: string;
  label: string;
  right: React.ReactNode;
}) {
  return (
    <View className="flex-row items-center px-4 py-4">
      <FontAwesome name={icon as any} size={20} color={iconColor} />
      <Text className="text-white text-base ml-3 flex-1">{label}</Text>
      {right}
    </View>
  );
}
