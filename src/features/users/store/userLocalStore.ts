import { create } from 'zustand';
import type { UserListItem } from '../types/user.types';
import {
  longestValidPrefixLength,
  nextSelectedIdsAfterToggle,
} from '../lib/selection';

export type UserLocalStore = {
  favorites: Record<string, boolean>;
  selectedIds: string[];
  localPhones: Record<string, string>;
  toggleFavorite: (userId: string) => void;
  addManyFavorites: (userIds: string[]) => void;
  toggleSelectedOrdered: (
    userId: string,
    orderedUsers: UserListItem[],
  ) => void;
  selectAll: (orderedUsers: UserListItem[]) => void;
  updateLocalPhone: (userId: string, phone: string) => void;
  clearSelection: () => void;
  getSelectionPrefixLength: (orderedUsers: UserListItem[]) => number;
  normalizeSelection: (orderedUsers: UserListItem[]) => void;
};

export const useUserLocalStore = create<UserLocalStore>((set, get) => ({
  favorites: {},
  selectedIds: [],
  localPhones: {},

  toggleFavorite: (userId) =>
    set((s) => ({
      favorites: { ...s.favorites, [userId]: !s.favorites[userId] },
    })),

  addManyFavorites: (userIds) =>
    set((s) => {
      const next = { ...s.favorites };
      for (const id of userIds) {
        next[id] = true;
      }
      return { favorites: next };
    }),

  clearSelection: () => set({ selectedIds: [] }),

  normalizeSelection: (orderedUsers) =>
    set((s) => {
      const k = longestValidPrefixLength(orderedUsers, s.selectedIds);
      return { selectedIds: orderedUsers.slice(0, k).map((u) => u.id) };
    }),

  selectAll: (orderedUsers) =>
    set({ selectedIds: orderedUsers.map((u) => u.id) }),

  toggleSelectedOrdered: (userId, orderedUsers) =>
    set((s) => ({
      selectedIds: nextSelectedIdsAfterToggle(
        orderedUsers,
        s.selectedIds,
        userId,
      ),
    })),

  updateLocalPhone: (userId, phone) =>
    set((s) => ({
      localPhones: { ...s.localPhones, [userId]: phone },
    })),

  getSelectionPrefixLength: (orderedUsers) =>
    longestValidPrefixLength(orderedUsers, get().selectedIds),
}));
