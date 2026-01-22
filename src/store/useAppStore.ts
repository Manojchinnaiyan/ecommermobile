// Global app store using Zustand

import {create} from 'zustand';
import type {User} from '@apptypes/index';

interface AppState {
  // Auth state
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;

  // Theme
  isDarkMode: boolean;

  // Actions
  setUser: (user: User | null) => void;
  setIsLoading: (loading: boolean) => void;
  toggleDarkMode: () => void;
  logout: () => void;
}

export const useAppStore = create<AppState>(set => ({
  // Initial state
  user: null,
  isAuthenticated: false,
  isLoading: false,
  isDarkMode: false,

  // Actions
  setUser: user =>
    set({
      user,
      isAuthenticated: !!user,
    }),

  setIsLoading: isLoading => set({isLoading}),

  toggleDarkMode: () =>
    set(state => ({
      isDarkMode: !state.isDarkMode,
    })),

  logout: () =>
    set({
      user: null,
      isAuthenticated: false,
    }),
}));
