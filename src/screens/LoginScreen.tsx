import React, { useMemo, useRef, useState, ComponentRef } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  Image,
  StyleSheet,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { FONT_SIZES, RADIUS, SPACING, ThemeColors } from '../constants/theme';
import { validateEmail, validatePassword } from '../utils/validation';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;
type InputRef = ComponentRef<typeof TextInput>;

export default function LoginScreen({ navigation }: Props) {
  const { login } = useAuth();
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const passwordRef = useRef<InputRef>(null);

  const handleLogin = async () => {
    const emailCheck = validateEmail(email);
    if (!emailCheck.isValid) {
      setError(emailCheck.error ?? 'Geçersiz e-posta.');
      return;
    }
    const passCheck = validatePassword(password);
    if (!passCheck.isValid) {
      setError(passCheck.error ?? 'Geçersiz şifre.');
      return;
    }

    try {
      setSubmitting(true);
      setError(null);
      await login(email, password);
    } catch {
      setError('Giriş başarısız. E-posta veya şifre hatalı.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.brandBlock}>
          <Image
            source={require('../../assets/logo.png')}
            style={styles.logoImage}
            resizeMode="contain"
          />
          <Text style={styles.brandName}>SporTakip</Text>
          <Text style={styles.brandSubtitle}>
            Antrenman programlarını planla ve düzenli takip et.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Giriş Yap</Text>

          {error && (
            <View style={styles.errorBox}>
              <Text style={styles.errorText}>{error}</Text>
            </View>
          )}

          <Text style={styles.label}>E-posta</Text>
          <TextInput
            style={styles.input}
            placeholder="ornek@eposta.com"
            placeholderTextColor={colors.textSecondary}
            keyboardType="email-address"
            autoCapitalize="none"
            returnKeyType="next"
            onSubmitEditing={() => passwordRef.current?.focus()}
            value={email}
            onChangeText={setEmail}
          />

          <Text style={styles.label}>Şifre</Text>
          <TextInput
            ref={passwordRef}
            style={styles.input}
            placeholder="Şifreniz"
            placeholderTextColor={colors.textSecondary}
            secureTextEntry
            returnKeyType="done"
            onSubmitEditing={handleLogin}
            value={password}
            onChangeText={setPassword}
          />

          <Pressable
            style={styles.button}
            onPress={handleLogin}
            disabled={submitting}
          >
            {submitting ? (
              <ActivityIndicator color={colors.onPrimary} />
            ) : (
              <Text style={styles.buttonText}>Giriş Yap</Text>
            )}
          </Pressable>
        </View>

        <Pressable
          style={styles.footerLink}
          onPress={() => navigation.navigate('Register')}
        >
          <Text style={styles.footerMuted}>Hesabın yok mu? </Text>
          <Text style={styles.footerAccent}>Kayıt Ol</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    flex: { flex: 1, backgroundColor: colors.background },
    container: {
      flexGrow: 1,
      justifyContent: 'center',
      padding: SPACING.lg,
    },
    brandBlock: { alignItems: 'center', marginBottom: SPACING.lg },
    logoImage: {
      width: 76,
      height: 76,
      marginBottom: SPACING.sm,
    },
    brandName: {
      fontSize: FONT_SIZES.title,
      fontWeight: '800',
      color: colors.text,
    },
    brandSubtitle: {
      fontSize: FONT_SIZES.small,
      color: colors.textSecondary,
      textAlign: 'center',
      marginTop: 4,
    },
    card: {
      backgroundColor: colors.card,
      borderRadius: RADIUS.lg,
      borderWidth: 1,
      borderColor: colors.border,
      padding: SPACING.md,
    },
    cardTitle: {
      fontSize: FONT_SIZES.large,
      fontWeight: '700',
      color: colors.text,
      marginBottom: SPACING.sm,
    },
    label: {
      fontSize: FONT_SIZES.small,
      fontWeight: '600',
      color: colors.textSecondary,
      marginTop: SPACING.sm,
      marginBottom: 6,
    },
    input: {
      backgroundColor: colors.surfaceMuted,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: RADIUS.md,
      paddingHorizontal: 14,
      paddingVertical: 12,
      fontSize: FONT_SIZES.medium,
      color: colors.text,
    },
    errorBox: {
      backgroundColor: colors.dangerSoft,
      borderRadius: RADIUS.sm,
      padding: 10,
      marginBottom: SPACING.xs,
    },
    errorText: { color: colors.danger, fontSize: FONT_SIZES.small },
    button: {
      backgroundColor: colors.primary,
      paddingVertical: 14,
      borderRadius: RADIUS.md,
      alignItems: 'center',
      marginTop: SPACING.lg,
    },
    buttonText: {
      color: colors.onPrimary,
      fontSize: FONT_SIZES.medium,
      fontWeight: '700',
    },
    footerLink: {
      flexDirection: 'row',
      justifyContent: 'center',
      marginTop: SPACING.lg,
    },
    footerMuted: { color: colors.textSecondary, fontSize: FONT_SIZES.medium },
    footerAccent: {
      color: colors.primary,
      fontSize: FONT_SIZES.medium,
      fontWeight: '700',
    },
  });
}
