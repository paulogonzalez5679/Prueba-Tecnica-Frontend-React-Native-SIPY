import { useMemo, useState, useCallback, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  ActivityIndicator,
  Pressable,
} from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { useUsersQuery } from '../hooks/useUsersQuery';
import { useUserLocal } from '../hooks/useUserLocal';
import type { UserListItem } from '../types/user.types';
import type { RootStackParamList } from '../../../navigation/types';
import { colors } from '../../../theme/colors';
import { UserManagementTable } from '../components/UserManagementTable';
import { FavoriteMiniCard } from '../components/FavoriteMiniCard';
import { UserCard } from '../components/UserCard';
import { PrimaryButton, OutlineButton } from '../../../shared/components/Buttons';
import { AppCheckbox } from '../../../shared/components/AppCheckbox';

type Nav = NativeStackNavigationProp<RootStackParamList, 'Home'>;

function matchesSearch(user: UserListItem, q: string) {
  if (!q.trim()) {
    return true;
  }
  const s = q.trim().toLowerCase();
  const hay = `${user.firstName} ${user.lastName}`.toLowerCase();
  return hay.includes(s);
}

export function HomeScreen() {
  const navigation = useNavigation<Nav>();
  const { data, isLoading, isError, isFetching, refetch, error } =
    useUsersQuery();
  const {
    favorites,
    selectedIds,
    toggleFavorite,
    toggleSelectedOrdered,
    selectAll,
    clearSelection,
    addManyFavorites,
    getSelectionPrefixLength,
    normalizeSelection,
  } = useUserLocal();

  const [search, setSearch] = useState('');
  const [onlyFavorites, setOnlyFavorites] = useState(false);

  const orderedUsers = useMemo(() => {
    const base = data ?? [];
    const favFiltered = onlyFavorites
      ? base.filter((u) => favorites[u.id])
      : base;
    return favFiltered.filter((u) => matchesSearch(u, search));
  }, [data, onlyFavorites, favorites, search]);

  useEffect(() => {
    normalizeSelection(orderedUsers);
  }, [orderedUsers, normalizeSelection]);

  const favoriteUsers = useMemo(() => {
    const base = data ?? [];
    return base.filter((u) => favorites[u.id]);
  }, [data, favorites]);

  const k = getSelectionPrefixLength(orderedUsers);
  const allSelected =
    orderedUsers.length > 0 && k === orderedUsers.length;

  const toggleSelectAll = useCallback(() => {
    if (allSelected) {
      clearSelection();
    } else {
      selectAll(orderedUsers);
    }
  }, [allSelected, clearSelection, selectAll, orderedUsers]);

  const onAddSelectionToFavorites = useCallback(() => {
    if (selectedIds.length === 0) {
      return;
    }
    addManyFavorites(selectedIds);
    clearSelection();
  }, [addManyFavorites, clearSelection, selectedIds]);

  const renderFavorite = useCallback(
    ({ item }: { item: UserListItem }) => (
      <FavoriteMiniCard
        user={item}
        onOpenDetail={() =>
          navigation.navigate('Detail', { userId: item.id })
        }
      />
    ),
    [navigation],
  );

  const renderUser = useCallback(
    ({ item, index }: { item: UserListItem; index: number }) => (
      <UserCard
        user={item}
        index={index}
        orderedUsers={orderedUsers}
        selectedIds={selectedIds}
        isFavorite={!!favorites[item.id]}
        onToggleFavorite={() => toggleFavorite(item.id)}
        onToggleSelect={() => toggleSelectedOrdered(item.id, orderedUsers)}
        onDetail={() => navigation.navigate('Detail', { userId: item.id })}
      />
    ),
    [
      favorites,
      navigation,
      orderedUsers,
      selectedIds,
      toggleFavorite,
      toggleSelectedOrdered,
    ],
  );

  const listHeader = useMemo(
    () => (
      <View style={styles.headerBlock}>
        <View style={styles.cardPanel}>
          <Text style={styles.panelTitle}>Wallet Users</Text>
          <View style={styles.searchRow}>
            <View style={styles.searchBox}>
              <Ionicons
                name="search"
                size={18}
                color={colors.textSecondary}
                style={styles.searchIcon}
              />
              <TextInput
                value={search}
                onChangeText={setSearch}
                placeholder="Buscar por nombre/apellido..."
                placeholderTextColor={colors.textSecondary}
                style={styles.searchInput}
                accessibilityLabel="Buscar por nombre o apellido"
              />
            </View>
            <Pressable
              onPress={() => setOnlyFavorites((v) => !v)}
              style={[
                styles.favFilterBtn,
                onlyFavorites && styles.favFilterBtnOn,
              ]}
              accessibilityRole="button"
              accessibilityLabel="Filtrar favoritos"
            >
              <Ionicons
                name="heart"
                size={18}
                color={onlyFavorites ? colors.primary : colors.primary}
              />
              <Text
                style={[
                  styles.favFilterText,
                  onlyFavorites && styles.favFilterTextOn,
                ]}
              >
                Favoritos
              </Text>
            </Pressable>
          </View>
          <UserManagementTable
            users={orderedUsers}
            onDetail={(id) => navigation.navigate('Detail', { userId: id })}
          />
        </View>

        <View style={styles.favSection}>
          {favoriteUsers.length === 0 ? (
            <Text style={styles.favEmpty}>Aún no tienes favoritos</Text>
          ) : (
            <FlatList
              horizontal
              data={favoriteUsers}
              keyExtractor={(u) => u.id}
              renderItem={renderFavorite}
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.favListContent}
              windowSize={3}
            />
          )}
        </View>

        <View style={styles.toolbar}>
          <View style={styles.toolbarLeft}>
            <AppCheckbox
              checked={allSelected}
              onPress={toggleSelectAll}
              disabled={orderedUsers.length === 0}
              accessibilityLabel="Seleccionar todos"
            />
            <Text style={styles.toolbarLabel}>Seleccionar todos</Text>
          </View>
          <Text style={styles.orderLabel}>
            Orden: <Text style={styles.orderBold}>Apellido ↑</Text>
          </Text>
        </View>
        <View style={styles.batchRow}>
          <OutlineButton
            label="Agregar selección a favoritos"
            onPress={onAddSelectionToFavorites}
            disabled={selectedIds.length === 0}
            style={styles.batchBtn}
          />
          <Text style={styles.ruleHint}>
            La selección múltiple sigue el orden por apellido: solo el siguiente
            en la lista o el último seleccionado.
          </Text>
        </View>
      </View>
    ),
    [
      allSelected,
      favoriteUsers,
      navigation,
      onlyFavorites,
      onAddSelectionToFavorites,
      orderedUsers,
      renderFavorite,
      search,
      selectedIds.length,
      toggleSelectAll,
    ],
  );

  if (isLoading) {
    return (
      <SafeAreaView style={styles.center} edges={['bottom']}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={styles.hint}>Cargando usuarios…</Text>
      </SafeAreaView>
    );
  }

  if (isError) {
    return (
      <SafeAreaView style={styles.center} edges={['bottom']}>
        <Text style={styles.errorTitle}>No se pudo cargar</Text>
        <Text style={styles.errorMsg}>
          {error instanceof Error ? error.message : 'Error desconocido'}
        </Text>
        <PrimaryButton label="Reintentar" onPress={() => refetch()} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={['bottom']}>
      <FlashList
        data={orderedUsers}
        keyExtractor={(u) => u.id}
        renderItem={renderUser}
        extraData={{ selectedIds, favorites }}
        nestedScrollEnabled
        keyboardShouldPersistTaps="handled"
        ListHeaderComponent={listHeader}
        ListEmptyComponent={
          <View style={styles.emptyWrap}>
            <Text style={styles.emptyText}>
              {onlyFavorites || search.trim()
                ? 'No hay usuarios con esos criterios.'
                : 'No hay usuarios para mostrar.'}
            </Text>
          </View>
        }
        onRefresh={() => refetch()}
        refreshing={isFetching && !isLoading}
        contentContainerStyle={styles.listContent}
        ListFooterComponent={
          <View style={styles.pagination}>
            <Text style={styles.pageMuted}>‹</Text>
            <View style={styles.pageBox}>
              <Text style={styles.pageNum}>1</Text>
            </View>
            <Text style={styles.pageMuted}>›</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  center: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  hint: {
    marginTop: 12,
    color: colors.textSecondary,
    fontSize: 15,
  },
  errorTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 8,
  },
  errorMsg: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: 20,
  },
  listContent: {
    paddingBottom: 24,
  },
  headerBlock: {
    paddingTop: 8,
  },
  cardPanel: {
    marginHorizontal: 16,
    marginBottom: 12,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  panelTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: colors.text,
    marginBottom: 14,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  searchBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingHorizontal: 10,
    minHeight: 44,
    backgroundColor: '#FAFAFA',
  },
  searchIcon: { marginRight: 6 },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: colors.text,
    paddingVertical: 8,
  },
  favFilterBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    minHeight: 44,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.primary,
    backgroundColor: colors.surface,
  },
  favFilterBtnOn: {
    backgroundColor: colors.primaryMuted,
  },
  favFilterText: {
    color: colors.primary,
    fontWeight: '600',
    fontSize: 14,
  },
  favFilterTextOn: {
    color: colors.primary,
  },
  favSection: {
    minHeight: 56,
    marginBottom: 8,
  },
  favEmpty: {
    marginHorizontal: 20,
    marginBottom: 12,
    color: colors.textSecondary,
    fontSize: 14,
  },
  favListContent: {
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  toolbar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 8,
    flexWrap: 'wrap',
    gap: 8,
  },
  toolbarLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  toolbarLabel: {
    fontSize: 14,
    color: colors.text,
  },
  orderLabel: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  orderBold: {
    fontWeight: '700',
    color: colors.text,
  },
  batchRow: {
    paddingHorizontal: 16,
    marginBottom: 8,
  },
  batchBtn: {
    alignSelf: 'stretch',
  },
  ruleHint: {
    marginTop: 10,
    fontSize: 12,
    color: colors.textSecondary,
    lineHeight: 16,
  },
  emptyWrap: {
    padding: 32,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 15,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  pagination: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
    paddingVertical: 16,
  },
  pageBox: {
    minWidth: 36,
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.primary,
    alignItems: 'center',
  },
  pageNum: {
    fontWeight: '700',
    color: colors.primary,
  },
  pageMuted: {
    fontSize: 18,
    color: colors.textSecondary,
  },
});
