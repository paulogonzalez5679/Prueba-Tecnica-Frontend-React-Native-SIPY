import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react';
import type { UserListItem } from '../types/user';

export type UserLocalState = {
  favorites: Record<string, boolean>;
  selectedIds: string[];
  localPhones: Record<string, string>;
};

type UserLocalContextValue = UserLocalState & {
  toggleFavorite: (userId: string) => void;
  addManyFavorites: (userIds: string[]) => void;
  toggleSelectedOrdered: (
    userId: string,
    orderedUsers: UserListItem[],
  ) => void;
  selectAll: (orderedUsers: UserListItem[]) => void;
  updateLocalPhone: (userId: string, phone: string) => void;
  clearSelection: () => void;
  /** Longitud del prefijo válido respecto a `orderedUsers` (0..n). */
  getSelectionPrefixLength: (orderedUsers: UserListItem[]) => number;
  /** Recorta la selección al mayor prefijo válido en la lista actual (p. ej. tras filtrar). */
  normalizeSelection: (orderedUsers: UserListItem[]) => void;
};

const UserLocalContext = createContext<UserLocalContextValue | null>(null);

function longestValidPrefixLength(
  orderedUsers: UserListItem[],
  selectedIds: string[],
): number {
  let k = 0;
  const n = Math.min(orderedUsers.length, selectedIds.length);
  while (k < n && orderedUsers[k].id === selectedIds[k]) {
    k++;
  }
  if (k === selectedIds.length) {
    return k;
  }
  return 0;
}

export function UserLocalProvider({ children }: { children: React.ReactNode }) {
  const [favorites, setFavorites] = useState<Record<string, boolean>>({});
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [localPhones, setLocalPhones] = useState<Record<string, string>>({});

  const toggleFavorite = useCallback((userId: string) => {
    setFavorites((prev) => ({ ...prev, [userId]: !prev[userId] }));
  }, []);

  const addManyFavorites = useCallback((userIds: string[]) => {
    setFavorites((prev) => {
      const next = { ...prev };
      for (const id of userIds) {
        next[id] = true;
      }
      return next;
    });
  }, []);

  const clearSelection = useCallback(() => {
    setSelectedIds([]);
  }, []);

  const normalizeSelection = useCallback((orderedUsers: UserListItem[]) => {
    setSelectedIds((prev) => {
      const k = longestValidPrefixLength(orderedUsers, prev);
      return orderedUsers.slice(0, k).map((u) => u.id);
    });
  }, []);

  const selectAll = useCallback((orderedUsers: UserListItem[]) => {
    setSelectedIds(orderedUsers.map((u) => u.id));
  }, []);

  const toggleSelectedOrdered = useCallback(
    (userId: string, orderedUsers: UserListItem[]) => {
      setSelectedIds((prev) => {
        const k = longestValidPrefixLength(orderedUsers, prev);
        const normalized =
          k === prev.length ? prev : orderedUsers.slice(0, k).map((u) => u.id);

        const i = orderedUsers.findIndex((u) => u.id === userId);
        if (i < 0) {
          return normalized;
        }

        if (normalized.length > 0 && i === normalized.length - 1) {
          return orderedUsers.slice(0, normalized.length - 1).map((u) => u.id);
        }
        if (i === normalized.length) {
          return orderedUsers.slice(0, normalized.length + 1).map((u) => u.id);
        }
        return normalized;
      });
    },
    [],
  );

  const updateLocalPhone = useCallback((userId: string, phone: string) => {
    setLocalPhones((prev) => ({ ...prev, [userId]: phone }));
  }, []);

  const getSelectionPrefixLength = useCallback(
    (orderedUsers: UserListItem[]) =>
      longestValidPrefixLength(orderedUsers, selectedIds),
    [selectedIds],
  );

  const value = useMemo(
    () => ({
      favorites,
      selectedIds,
      localPhones,
      toggleFavorite,
      addManyFavorites,
      toggleSelectedOrdered,
      selectAll,
      updateLocalPhone,
      clearSelection,
      getSelectionPrefixLength,
      normalizeSelection,
    }),
    [
      favorites,
      selectedIds,
      localPhones,
      toggleFavorite,
      addManyFavorites,
      toggleSelectedOrdered,
      selectAll,
      updateLocalPhone,
      clearSelection,
      getSelectionPrefixLength,
      normalizeSelection,
    ],
  );

  return (
    <UserLocalContext.Provider value={value}>
      {children}
    </UserLocalContext.Provider>
  );
}

export function useUserLocal() {
  const ctx = useContext(UserLocalContext);
  if (!ctx) {
    throw new Error('useUserLocal must be used within UserLocalProvider');
  }
  return ctx;
}

/** Índice del usuario en la lista ordenada, o -1. */
/**
 * Checkbox marcado solo para índices < k (prefijo seleccionado).
 * Interacción solo en el borde: índice k (añadir) o k-1 (quitar si k>0).
 */
export function selectionRowMeta(
  orderedUsers: UserListItem[],
  selectedIds: string[],
  index: number,
) {
  const k = longestValidPrefixLength(orderedUsers, selectedIds);
  const checked = index < k;
  const canToggle = k > 0 && index === k - 1 ? true : index === k;
  return { checked, canToggle, prefixLength: k };
}
