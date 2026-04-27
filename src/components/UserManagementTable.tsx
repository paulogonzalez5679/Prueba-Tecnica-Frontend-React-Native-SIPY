import { View, Text, StyleSheet, FlatList } from 'react-native';
import type { UserListItem } from '../types/user';
import { colors } from '../theme/colors';
import { Avatar } from './Avatar';
import { PrimaryButton, OutlineButton } from './Buttons';

type Props = {
  users: UserListItem[];
  onDetail: (userId: string) => void;
};

const ROW_H = 52;
const TABLE_MAX_H = 280;

function TableHeader() {
  return (
    <View style={styles.headerRow}>
      <Text style={[styles.th, styles.colFoto]}>FOTO</Text>
      <Text style={[styles.th, styles.colNombre]}>NOMBRE</Text>
      <Text style={[styles.th, styles.colAcciones]}>ACCIONES</Text>
    </View>
  );
}

function TableFooter() {
  return (
    <View style={styles.tableFooter}>
      <Text style={styles.orderInline}>
        Orden: <Text style={styles.orderBold}>Apellido ↑</Text>
      </Text>
      <View style={styles.miniPagination}>
        <Text style={styles.pageMuted}>‹</Text>
        <View style={styles.pageBox}>
          <Text style={styles.pageNum}>1</Text>
        </View>
        <Text style={styles.pageMuted}>›</Text>
      </View>
    </View>
  );
}

function TableEmpty() {
  return (
    <View style={styles.emptyTable}>
      <Text style={styles.emptyTableText}>
        No hay usuarios que coincidan con la búsqueda o el filtro.
      </Text>
    </View>
  );
}

export function UserManagementTable({ users, onDetail }: Props) {
  return (
    <View style={styles.wrap}>
      <FlatList
        data={users}
        keyExtractor={(u) => u.id}
        ListHeaderComponent={TableHeader}
        ListEmptyComponent={TableEmpty}
        ListFooterComponent={users.length > 0 ? TableFooter : null}
        renderItem={({ item }) => (
          <View style={styles.dataRow}>
            <View style={styles.colFoto}>
              <Avatar uri={item.picture} size={40} />
            </View>
            <Text style={styles.nameCell} numberOfLines={2}>
              {item.firstName} {item.lastName}
            </Text>
            <View style={styles.colAcciones}>
              <OutlineButton
                label="Detalle"
                compact
                onPress={() => onDetail(item.id)}
              />
              <PrimaryButton
                label="Detalle"
                compact
                onPress={() => onDetail(item.id)}
              />
            </View>
          </View>
        )}
        style={styles.list}
        nestedScrollEnabled
        scrollEnabled={users.length > 4}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    marginTop: 16,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    overflow: 'hidden',
    maxHeight: TABLE_MAX_H,
    backgroundColor: colors.surface,
  },
  list: {
    maxHeight: TABLE_MAX_H,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 10,
    backgroundColor: colors.headerRow,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  th: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.textSecondary,
    letterSpacing: 0.3,
  },
  colFoto: {
    width: 56,
  },
  colNombre: {
    flex: 1,
    paddingHorizontal: 6,
  },
  colAcciones: {
    flexDirection: 'column',
    gap: 4,
    alignItems: 'flex-end',
    justifyContent: 'center',
    minWidth: 86,
  },
  dataRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 10,
    minHeight: ROW_H,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    backgroundColor: colors.surface,
  },
  nameCell: {
    flex: 1,
    paddingHorizontal: 6,
    fontSize: 14,
    fontWeight: '700',
    color: colors.text,
  },
  tableFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
    paddingHorizontal: 12,
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  orderInline: {
    fontSize: 12,
    color: colors.textSecondary,
    flex: 1,
  },
  orderBold: {
    fontWeight: '700',
    color: colors.text,
  },
  miniPagination: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  pageBox: {
    minWidth: 28,
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: colors.primary,
    alignItems: 'center',
  },
  pageNum: {
    fontWeight: '700',
    fontSize: 13,
    color: colors.primary,
  },
  pageMuted: {
    fontSize: 16,
    color: colors.textSecondary,
  },
  emptyTable: {
    paddingVertical: 20,
    paddingHorizontal: 12,
    backgroundColor: colors.surface,
  },
  emptyTableText: {
    fontSize: 13,
    color: colors.textSecondary,
    textAlign: 'center',
  },
});
