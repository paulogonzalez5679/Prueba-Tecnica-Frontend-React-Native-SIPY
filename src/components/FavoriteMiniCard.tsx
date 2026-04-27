import { StyleSheet, Text, View } from 'react-native';
import { Avatar } from './Avatar';
import { OutlineButton } from './Buttons';
import type { UserListItem } from '../types/user';
import { colors } from '../theme/colors';

type Props = {
  user: UserListItem;
  onOpenDetail: () => void;
};

export function FavoriteMiniCard({ user, onOpenDetail }: Props) {
  return (
    <View style={styles.card}>
      <Avatar uri={user.picture} size={56} />
      <Text style={styles.name} numberOfLines={2}>
        {user.firstName} {user.lastName}
      </Text>
      <OutlineButton
        label="Detalle"
        onPress={onOpenDetail}
        style={styles.btn}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 120,
    marginRight: 12,
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    alignItems: 'center',
  },
  name: {
    marginTop: 8,
    fontWeight: '700',
    fontSize: 13,
    color: colors.text,
    textAlign: 'center',
    minHeight: 36,
  },
  btn: {
    marginTop: 10,
    width: '100%',
    minHeight: 36,
    paddingHorizontal: 8,
  },
});
