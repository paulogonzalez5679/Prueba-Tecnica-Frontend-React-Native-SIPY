import { memo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Avatar } from '../../../shared/components/Avatar';
import { OutlineButton } from '../../../shared/components/Buttons';
import { AppCheckbox } from '../../../shared/components/AppCheckbox';
import type { UserListItem } from '../types/user.types';
import { colors } from '../../../theme/colors';
import { selectionRowMeta } from '../lib/selection';

type Props = {
  user: UserListItem;
  index: number;
  orderedUsers: UserListItem[];
  selectedIds: string[];
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onToggleSelect: () => void;
  onDetail: () => void;
};

function UserCardInner({
  user,
  index,
  orderedUsers,
  selectedIds,
  isFavorite,
  onToggleFavorite,
  onToggleSelect,
  onDetail,
}: Props) {
  const { checked, canToggle } = selectionRowMeta(
    orderedUsers,
    selectedIds,
    index,
  );

  return (
    <View style={styles.card}>
      <Avatar uri={user.picture} size={64} />
      <View style={styles.middle}>
        <Text style={styles.title} numberOfLines={1}>
          {user.firstName} {user.lastName}
        </Text>
        <Text style={styles.sub} numberOfLines={1}>
          {user.email}
        </Text>
        <Text style={styles.sub} numberOfLines={1}>
          {user.country}
          {user.city ? ` · ${user.city}` : ''}
        </Text>
        <View style={styles.rowActions}>
          <OutlineButton label="Ver detalle" onPress={onDetail} />
        </View>
      </View>
      <View style={styles.right}>
        <Pressable
          onPress={onToggleFavorite}
          hitSlop={10}
          style={styles.iconHit}
          accessibilityRole="button"
          accessibilityLabel={
            isFavorite ? 'Quitar de favoritos' : 'Agregar a favoritos'
          }
        >
          <Ionicons
            name={isFavorite ? 'heart' : 'heart-outline'}
            size={22}
            color={isFavorite ? colors.favoriteActive : colors.textSecondary}
          />
        </Pressable>
        <AppCheckbox
          checked={checked}
          onPress={onToggleSelect}
          disabled={!canToggle}
          accessibilityLabel={`Seleccionar ${user.fullName}`}
        />
      </View>
    </View>
  );
}

export const UserCard = memo(UserCardInner);

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    padding: 14,
    marginHorizontal: 16,
    marginBottom: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    alignItems: 'stretch',
  },
  middle: {
    flex: 1,
    marginLeft: 12,
    minWidth: 0,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
  },
  sub: {
    marginTop: 4,
    fontSize: 13,
    color: colors.textSecondary,
  },
  rowActions: {
    marginTop: 10,
    alignSelf: 'flex-start',
  },
  right: {
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    paddingLeft: 8,
    minWidth: 52,
  },
  iconHit: {
    minWidth: 44,
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
