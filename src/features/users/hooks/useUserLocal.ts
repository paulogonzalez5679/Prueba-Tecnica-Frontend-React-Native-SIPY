import { useShallow } from 'zustand/react/shallow';
import {
  useUserLocalStore,
  type UserLocalStore,
} from '../store/userLocalStore';

/**
 * Vista del store local de usuarios (favoritos, selección, teléfonos).
 * Mantiene la misma forma que el antiguo Context para no acoplar pantallas al store.
 */
export function useUserLocal() {
  return useUserLocalStore(
    useShallow((s: UserLocalStore) => ({
      favorites: s.favorites,
      selectedIds: s.selectedIds,
      localPhones: s.localPhones,
      toggleFavorite: s.toggleFavorite,
      addManyFavorites: s.addManyFavorites,
      toggleSelectedOrdered: s.toggleSelectedOrdered,
      selectAll: s.selectAll,
      updateLocalPhone: s.updateLocalPhone,
      clearSelection: s.clearSelection,
      getSelectionPrefixLength: s.getSelectionPrefixLength,
      normalizeSelection: s.normalizeSelection,
    })),
  );
}
