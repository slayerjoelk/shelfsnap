import { Platform } from 'react-native';
import Purchases, { 
  LOG_LEVEL, 
  PurchasesPackage,
  CustomerInfo,
} from 'react-native-purchases';

const API_KEYS = {
  ios: 'YOUR_REVENUECAT_IOS_KEY',
  android: 'YOUR_REVENUECAT_ANDROID_KEY',
};

let initialized = false;

export async function initRevenueCat() {
  if (initialized) return;
  const key = Platform.OS === 'ios' ? API_KEYS.ios : API_KEYS.android;
  if (key === 'YOUR_REVENUECAT_IOS_KEY') {
    // Dev mode — no key configured yet
    return;
  }
  Purchases.setLogLevel(LOG_LEVEL.DEBUG);
  Purchases.configure({ apiKey: key });
  initialized = true;
}

export async function getOfferings(): Promise<PurchasesPackage[]> {
  try {
    const offerings = await Purchases.getOfferings();
    return offerings.current?.availablePackages || [];
  } catch {
    return [];
  }
}

export async function purchasePackage(pkg: PurchasesPackage) {
  return Purchases.purchasePackage(pkg);
}

export async function restorePurchases(): Promise<CustomerInfo> {
  return Purchases.restorePurchases();
}

export async function getCustomerInfo(): Promise<CustomerInfo> {
  return Purchases.getCustomerInfo();
}

export const PREMIUM_ENTITLEMENT = 'premium';
