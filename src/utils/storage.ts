// MMKV Storage - High performance key-value storage
// Using react-native-mmkv v4 with Nitro Modules

import {createMMKV, type MMKV} from 'react-native-mmkv';

// Initialize MMKV storage instance
export const storage: MMKV = createMMKV({id: 'ecommerce-app-storage'});

// Typed storage helpers
export const StorageService = {
  // String
  setString: (key: string, value: string): void => {
    storage.set(key, value);
  },
  getString: (key: string): string | undefined => {
    return storage.getString(key);
  },

  // Number
  setNumber: (key: string, value: number): void => {
    storage.set(key, value);
  },
  getNumber: (key: string): number | undefined => {
    return storage.getNumber(key);
  },

  // Boolean
  setBoolean: (key: string, value: boolean): void => {
    storage.set(key, value);
  },
  getBoolean: (key: string): boolean | undefined => {
    return storage.getBoolean(key);
  },

  // Object (JSON)
  setObject: <T>(key: string, value: T): void => {
    storage.set(key, JSON.stringify(value));
  },
  getObject: <T>(key: string): T | undefined => {
    const value = storage.getString(key);
    if (value) {
      try {
        return JSON.parse(value) as T;
      } catch {
        return undefined;
      }
    }
    return undefined;
  },

  // Delete
  remove: (key: string): boolean => {
    return storage.remove(key);
  },

  // Check if key exists
  contains: (key: string): boolean => {
    return storage.contains(key);
  },

  // Clear all
  clearAll: (): void => {
    storage.clearAll();
  },

  // Get all keys
  getAllKeys: (): string[] => {
    return storage.getAllKeys();
  },
};

// Storage keys constants
export const STORAGE_KEYS = {
  AUTH_TOKEN: 'auth_token',
  REFRESH_TOKEN: 'refresh_token',
  USER_DATA: 'user_data',
  THEME: 'theme',
  ONBOARDING_COMPLETED: 'onboarding_completed',
  LANGUAGE: 'language',
  CART: 'cart',
  FAVORITES: 'favorites',
} as const;
