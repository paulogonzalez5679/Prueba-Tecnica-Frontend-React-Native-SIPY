import { Image, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';

type Props = {
  uri?: string;
  size: number;
};

export function Avatar({ uri, size }: Props) {
  return (
    <View style={[styles.wrap, { width: size, height: size, borderRadius: 8 }]}>
      {uri ? (
        <Image
          source={{ uri }}
          style={{ width: size, height: size, borderRadius: 8 }}
          accessibilityIgnoresInvertColors
        />
      ) : (
        <Ionicons name="person" size={size * 0.45} color={colors.textSecondary} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    backgroundColor: '#E5E7EB',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
});
