import {
  Pressable,
  StyleSheet,
  Text,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { colors } from '../../theme/colors';

type BtnProps = {
  label: string;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
  disabled?: boolean;
  /** Tamaño reducido (p. ej. filas de tabla). */
  compact?: boolean;
};

export function PrimaryButton({
  label,
  onPress,
  style,
  disabled,
  compact,
}: BtnProps) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.primary,
        compact && styles.primaryCompact,
        pressed && styles.pressed,
        disabled && styles.disabled,
        style,
      ]}
      accessibilityRole="button"
      accessibilityLabel={label}
    >
      <Text style={[styles.primaryText, compact && styles.textCompact]}>
        {label}
      </Text>
    </Pressable>
  );
}

export function OutlineButton({
  label,
  onPress,
  style,
  disabled,
  compact,
}: BtnProps) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.outline,
        compact && styles.outlineCompact,
        pressed && styles.outlinePressed,
        disabled && styles.disabledOutline,
        style,
      ]}
      accessibilityRole="button"
      accessibilityLabel={label}
    >
      <Text style={[styles.outlineText, compact && styles.textCompact]}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  primary: {
    minHeight: 40,
    paddingHorizontal: 14,
    borderRadius: 8,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryCompact: {
    minHeight: 30,
    paddingHorizontal: 8,
    borderRadius: 6,
  },
  primaryText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 14,
  },
  textCompact: {
    fontSize: 12,
  },
  outline: {
    minHeight: 40,
    paddingHorizontal: 14,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  outlineCompact: {
    minHeight: 30,
    paddingHorizontal: 8,
    borderRadius: 6,
  },
  outlineText: {
    color: colors.text,
    fontWeight: '600',
    fontSize: 14,
  },
  pressed: { opacity: 0.88 },
  outlinePressed: { opacity: 0.85 },
  disabled: { opacity: 0.45 },
  disabledOutline: { opacity: 0.45 },
});
