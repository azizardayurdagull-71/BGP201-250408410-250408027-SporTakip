import React, { useEffect, useMemo, useState } from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  Alert,
  Switch,
  ScrollView,
} from 'react-native';
import { FONT_SIZES, RADIUS, SPACING, ThemeColors } from '../constants/theme';
import { useAuth } from '../context/AuthContext';
import { usePrograms } from '../context/ProgramContext';
import { useTheme } from '../context/ThemeContext';
import {
  fetchUserPhoto,
  saveUserPhoto,
  deleteUserPhoto,
} from '../services/profileService';
import ProfilePhotoPicker from '../components/ProfilePhotoPicker';

export default function ProfileScreen() {
  const { user, logout } = useAuth();
  const { programs } = usePrograms();
  const { colors, isDark, setDarkMode } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [photoLoading, setPhotoLoading] = useState(false);

  const initials = user?.email ? user.email.slice(0, 2).toUpperCase() : 'SP';
  const totalExercises = programs.reduce(
    (sum, program) => sum + program.exercises.length,
    0,
  );

  useEffect(() => {
    let active = true;
    const loadPhoto = async () => {
      if (!user) {
        setPhotoUri(null);
        return;
      }
      try {
        setPhotoLoading(true);
        const saved = await fetchUserPhoto(user.uid);
        if (active) {
          setPhotoUri(saved);
        }
      } catch {
        // Profil fotoğrafı yoksa veya alınamazsa varsayılan baş harf gösterilir
      } finally {
        if (active) {
          setPhotoLoading(false);
        }
      }
    };

    loadPhoto();
    return () => {
      active = false;
    };
  }, [user]);

  const handlePhotoSelected = async (photoDataUrl: string) => {
    setPhotoUri(photoDataUrl);
    if (!user) {
      return;
    }
    try {
      setPhotoLoading(true);
      await saveUserPhoto(user.uid, photoDataUrl);
    } catch (err: unknown) {
      const message =
        err instanceof Error
          ? err.message
          : 'Fotoğraf buluta kaydedilirken bir hata oluştu.';
      Alert.alert('Bilgi', message);
    } finally {
      setPhotoLoading(false);
    }
  };

  const handlePhotoRemoved = async () => {
    setPhotoUri(null);
    if (!user) {
      return;
    }
    try {
      setPhotoLoading(true);
      await deleteUserPhoto(user.uid);
    } catch (err: unknown) {
      const message =
        err instanceof Error
          ? err.message
          : 'Fotoğraf kaldırılırken bir hata oluştu.';
      Alert.alert('Hata', message);
    } finally {
      setPhotoLoading(false);
    }
  };

  const handleLogout = () => {
    Alert.alert('Çıkış Yap', 'Hesabından çıkış yapmak istiyor musun?', [
      { text: 'İptal', style: 'cancel' },
      {
        text: 'Çıkış Yap',
        style: 'destructive',
        onPress: async () => {
          try {
            await logout();
          } catch (err: unknown) {
            const message =
              err instanceof Error
                ? err.message
                : 'Çıkış yapılırken bir hata oluştu.';
            Alert.alert('Hata', message);
          }
        },
      },
    ]);
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <ProfilePhotoPicker
        photoUri={photoUri}
        initials={initials}
        loading={photoLoading}
        onPhotoSelected={handlePhotoSelected}
        onPhotoRemoved={handlePhotoRemoved}
      />

      <View style={styles.card}>
        <Text style={styles.sectionLabel}>HESAP BİLGİLERİ</Text>
        <Text style={styles.email}>{user?.email ?? 'Kullanıcı bilgisi yok'}</Text>

        <View style={styles.divider} />

        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{programs.length}</Text>
            <Text style={styles.statLabel}>Program</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{totalExercises}</Text>
            <Text style={styles.statLabel}>Hareket</Text>
          </View>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionLabel}>GÖRÜNÜM</Text>
        <View style={styles.settingRow}>
          <View style={styles.settingTextWrap}>
            <Text style={styles.settingTitle}>Karanlık Tema</Text>
            <Text style={styles.settingSubtitle}>
              {isDark ? 'Koyu arayüz aktif' : 'Açık arayüz aktif'}
            </Text>
          </View>
          <Switch
            value={isDark}
            onValueChange={setDarkMode}
            trackColor={{ false: colors.border, true: colors.primary }}
            thumbColor={colors.onPrimary}
          />
        </View>
      </View>

      <Pressable style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutButtonText}>Çıkış Yap</Text>
      </Pressable>
    </ScrollView>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    screen: { flex: 1, backgroundColor: colors.background },
    container: {
      padding: SPACING.md,
      paddingBottom: SPACING.lg,
      gap: SPACING.md,
    },
    card: {
      backgroundColor: colors.card,
      padding: SPACING.md,
      borderRadius: RADIUS.lg,
      borderWidth: 1,
      borderColor: colors.border,
    },
    sectionLabel: {
      fontSize: FONT_SIZES.xs,
      fontWeight: '700',
      letterSpacing: 0.8,
      color: colors.textSecondary,
      marginBottom: SPACING.sm,
    },
    email: {
      fontSize: FONT_SIZES.medium,
      fontWeight: '700',
      color: colors.text,
    },
    divider: {
      height: 1,
      backgroundColor: colors.border,
      marginVertical: SPACING.md,
    },
    statsRow: { flexDirection: 'row', alignItems: 'center' },
    statItem: { flex: 1, alignItems: 'center' },
    statValue: {
      fontSize: FONT_SIZES.title,
      fontWeight: '800',
      color: colors.primary,
    },
    statLabel: {
      fontSize: FONT_SIZES.small,
      color: colors.textSecondary,
      marginTop: 2,
    },
    statDivider: {
      width: 1,
      height: 36,
      backgroundColor: colors.border,
    },
    settingRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    settingTextWrap: { flex: 1, paddingRight: SPACING.sm },
    settingTitle: {
      fontSize: FONT_SIZES.medium,
      fontWeight: '600',
      color: colors.text,
    },
    settingSubtitle: {
      fontSize: FONT_SIZES.small,
      color: colors.textSecondary,
      marginTop: 2,
    },
    logoutButton: {
      backgroundColor: colors.dangerSoft,
      borderWidth: 1,
      borderColor: colors.danger,
      paddingVertical: 14,
      borderRadius: RADIUS.md,
      alignItems: 'center',
      marginTop: SPACING.sm,
    },
    logoutButtonText: {
      color: colors.danger,
      fontSize: FONT_SIZES.medium,
      fontWeight: '700',
    },
  });
}
