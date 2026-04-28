import { useMemo, useState, useCallback, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  Image,
  Pressable,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { useUsersQuery } from '../hooks/useUsersQuery';
import { useUserLocal } from '../hooks/useUserLocal';
import type { RootStackParamList } from '../../../navigation/types';
import { colors } from '../../../theme/colors';
import { PrimaryButton, OutlineButton } from '../../../shared/components/Buttons';

const MIN_PHONE_LEN = 8;

type Props = NativeStackScreenProps<RootStackParamList, 'Detail'>;

export function DetailScreen({ navigation, route }: Props) {
  const { userId } = route.params;
  const { data: users } = useUsersQuery();
  const {
    favorites,
    localPhones,
    toggleFavorite,
    updateLocalPhone,
  } = useUserLocal();

  const user = useMemo(
    () => users?.find((u) => u.id === userId),
    [users, userId],
  );

  const [draft, setDraft] = useState<string | null>(null);
  const [touched, setTouched] = useState(false);

  const stored = localPhones[userId] ?? '';
  const value = draft ?? stored;

  useEffect(() => {
    setDraft(null);
    setTouched(false);
  }, [userId]);

  const phoneError = useMemo(() => {
    if (!touched) {
      return null;
    }
    const t = value.trim();
    if (t.length === 0) {
      return 'El teléfono local no puede estar vacío.';
    }
    if (t.length < MIN_PHONE_LEN) {
      return `Mínimo ${MIN_PHONE_LEN} caracteres.`;
    }
    return null;
  }, [touched, value]);

  const onSavePhone = useCallback(() => {
    setTouched(true);
    const t = value.trim();
    if (t.length === 0 || t.length < MIN_PHONE_LEN) {
      return;
    }
    updateLocalPhone(userId, t);
    setDraft(null);
  }, [updateLocalPhone, userId, value]);

  const fav = !!favorites[userId];

  if (!user) {
    return (
      <SafeAreaView style={styles.center} edges={['bottom']}>
        <Text style={styles.muted}>Usuario no encontrado.</Text>
        <OutlineButton label="Volver" onPress={() => navigation.goBack()} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Image
          source={{ uri: user.pictureLarge }}
          style={styles.photo}
          accessibilityIgnoresInvertColors
        />
        <Text style={styles.name}>{user.fullName}</Text>
        <Text style={styles.muted}>Apellido: {user.lastName}</Text>
        <Row label="Email" value={user.email} />
        <Row label="Teléfono (API)" value={user.phoneOriginal} />
        <Text style={styles.label}>Teléfono local</Text>
        <TextInput
          value={value}
          onChangeText={(t) => {
            setDraft(t);
            setTouched(false);
          }}
          onBlur={() => setTouched(true)}
          placeholder="Ej. +593 99 000 0000"
          placeholderTextColor={colors.textSecondary}
          keyboardType="phone-pad"
          style={[styles.input, phoneError ? styles.inputError : null]}
          accessibilityLabel="Teléfono local editable"
        />
        {phoneError ? (
          <Text style={styles.error}>{phoneError}</Text>
        ) : null}
        <PrimaryButton label="Guardar teléfono local" onPress={onSavePhone} />
        <Row label="Edad" value={String(user.age)} />
        <Row label="País" value={user.country} />
        <Row label="Ciudad" value={user.city} />
        <Row label="Dirección" value={user.streetLine} />

        <View style={styles.actions}>
          <Pressable
            onPress={() => toggleFavorite(user.id)}
            style={styles.favRow}
            accessibilityRole="button"
            accessibilityLabel={
              fav ? 'Quitar de favoritos' : 'Agregar a favoritos'
            }
          >
            <Ionicons
              name={fav ? 'heart' : 'heart-outline'}
              size={24}
              color={fav ? colors.favoriteActive : colors.textSecondary}
            />
            <Text style={styles.favText}>
              {fav ? 'Quitar de favoritos' : 'Agregar a favoritos'}
            </Text>
          </Pressable>
          <OutlineButton label="Volver" onPress={() => navigation.goBack()} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    gap: 16,
  },
  scroll: {
    padding: 20,
    paddingBottom: 40,
  },
  photo: {
    width: '100%',
    aspectRatio: 1,
    maxHeight: 280,
    borderRadius: 16,
    backgroundColor: '#E5E7EB',
    alignSelf: 'center',
  },
  name: {
    marginTop: 16,
    fontSize: 22,
    fontWeight: '800',
    color: colors.text,
  },
  muted: {
    marginTop: 6,
    fontSize: 15,
    color: colors.textSecondary,
  },
  row: { marginTop: 14 },
  label: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
  value: {
    marginTop: 4,
    fontSize: 16,
    color: colors.text,
  },
  input: {
    marginTop: 8,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 16,
    color: colors.text,
    backgroundColor: colors.surface,
  },
  inputError: {
    borderColor: colors.error,
  },
  error: {
    marginTop: 6,
    color: colors.error,
    fontSize: 13,
  },
  actions: {
    marginTop: 28,
    gap: 14,
  },
  favRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    minHeight: 44,
  },
  favText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },
});
