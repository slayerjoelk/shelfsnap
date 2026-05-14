import { useState, useEffect, useCallback } from 'react';
import Purchases from 'react-native-purchases';
import { PREMIUM_ENTITLEMENT } from './revenuecat';

const FREE_ITEM_LIMIT = 50;
const FREE_CATEGORY_LIMIT = 3;

interface PremiumAccess {
  isPremium: boolean;
  itemLimit: number;
  categoryLimit: number;
  checking: boolean;
  canAddItem: boolean;
  canAddCategory: boolean;
  hasReachedItemLimit: boolean;
  hasReachedCategoryLimit: boolean;
}

export function usePremium(itemCount: number, categoryCount: number): PremiumAccess {
  const [isPremium, setIsPremium] = useState(false);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    checkPremium();
  }, []);

  const checkPremium = useCallback(async () => {
    try {
      const info = await Purchases.getCustomerInfo();
      setIsPremium(!!info.entitlements.active[PREMIUM_ENTITLEMENT]);
    } catch {
      setIsPremium(false);
    } finally {
      setChecking(false);
    }
  }, []);

  const itemLimit = isPremium ? Number.MAX_SAFE_INTEGER : FREE_ITEM_LIMIT;
  const categoryLimit = isPremium ? Number.MAX_SAFE_INTEGER : FREE_CATEGORY_LIMIT;

  return {
    isPremium,
    itemLimit,
    categoryLimit,
    checking,
    canAddItem: itemCount < itemLimit,
    canAddCategory: categoryCount < categoryLimit,
    hasReachedItemLimit: itemCount >= itemLimit,
    hasReachedCategoryLimit: categoryCount >= categoryLimit,
  };
}
