import { View, Text, Pressable, Switch, Alert, Platform } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { useState, useCallback } from 'react';
import { useInventory } from '@/lib/useInventory';
import { exportToCSV } from '@/lib/export';
import { initRevenueCat, restorePurchases, PREMIUM_ENTITLEMENT } from '@/lib/revenuecat';
import Purchases, { PurchasesPackage } from 'react-native-purchases';

export default function SettingsScreen() {
  const [notifications, setNotifications] = useState(true);
  const [exporting, setExporting] = useState(false);
  const [packages, setPackages] = useState<PurchasesPackage[]>([]);
  const [showPaywall, setShowPaywall] = useState(false);
  const { items } = useInventory();

  const handleExport = useCallback(async () => {
    if (items.length === 0) {
      Alert.alert('No Data', 'Add some items before exporting.');
      return;
    }
    setExporting(true);
    try {
      await exportToCSV(items);
    } catch {
      Alert.alert('Export Failed', 'Something went wrong exporting your data. Try again.');
    } finally {
      setExporting(false);
    }
  }, [items]);

  const handleRestore = useCallback(async () => {
    try {
      const info = await restorePurchases();
      const isPremium = info.entitlements.active[PREMIUM_ENTITLEMENT];
      Alert.alert('Restored', isPremium ? 'Premium access restored.' : 'No purchases found to restore.');
    } catch {
      Alert.alert('Error', 'Unable to restore purchases right now.');
    }
  }, []);

  const openPaywall = useCallback(async () => {
    try {
      await initRevenueCat();
      const offerings = await Purchases.getOfferings();
      const pkgs = offerings.current?.availablePackages || [];
      setPackages(pkgs);
      setShowPaywall(pkgs.length > 0);
    } catch {
      Alert.alert('Not Available', 'Premium features are coming soon.');
    }
  }, []);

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
            icon="star"
            iconColor="#fbbf24"
            label="Get Premium"
            right={
              <Pressable
                onPress={openPaywall}
                className="bg-shelf-500 px-3 py-1.5 rounded-lg"
              >
                <Text className="text-white text-xs font-bold">UPGRADE</Text>
              </Pressable>
            }
          />
        </View>

        <Text className="text-slate-400 text-sm font-semibold mb-3 px-1 mt-6">DATA</Text>

        <View className="bg-slate-850 rounded-xl border border-slate-700/50">
          <Pressable
            onPress={handleExport}
            disabled={exporting}
            className="flex-row items-center px-4 py-4 active:opacity-70"
          >
            <FontAwesome
              name={exporting ? 'spinner' : 'download'}
              size={20}
              color="#3b82f6"
            />
            <Text className="text-white text-base ml-3 flex-1">
              {exporting ? 'Exporting...' : 'Export Data (CSV)'}
            </Text>
            <FontAwesome name="chevron-right" size={14} color="#475569" />
          </Pressable>
          <View className="h-px bg-slate-700 mx-4" />
          <Pressable
            onPress={handleRestore}
            className="flex-row items-center px-4 py-4 active:opacity-70"
          >
            <FontAwesome name="refresh" size={20} color="#8b5cf6" />
            <Text className="text-white text-base ml-3 flex-1">Restore Purchases</Text>
            <FontAwesome name="chevron-right" size={14} color="#475569" />
          </Pressable>
          <View className="h-px bg-slate-700 mx-4" />
          <Pressable
            onPress={() =>
              Alert.alert('Privacy Policy', 'All data stays on your device. No cloud servers. No tracking. No data sharing. Ever.')
            }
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
