import React, { useMemo } from 'react';
import {
  View,
  Text,
  Pressable,
  FlatList,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { FONT_SIZES, RADIUS, SPACING, ThemeColors } from '../constants/theme';
import { usePrograms } from '../context/ProgramContext';
import { useTheme } from '../context/ThemeContext';
import { WorkoutProgram } from '../types';
import AppIcon from '../components/AppIcon';

type NavProp = NativeStackNavigationProp<RootStackParamList>;

export default function ProgramsScreen() {
  const navigation = useNavigation<NavProp>();
  const { programs, loading, error, refreshPrograms, deleteProgram } = usePrograms();
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  const handleDelete = (item: WorkoutProgram) => {
    Alert.alert('Programı Sil', `"${item.name}" programını silmek istiyor musun?`, [
      { text: 'İptal', style: 'cancel' },
      {
        text: 'Sil',
        style: 'destructive',
        onPress: async () => {
          try {
            await deleteProgram(item.id);
          } catch (err: unknown) {
            const message =
              err instanceof Error ? err.message : 'Silme işlemi başarısız oldu.';
            Alert.alert('Hata', message);
          }
        },
      },
    ]);
  };

  if (loading && programs.length === 0) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={styles.emptyText}>Programlar yükleniyor...</Text>
      </View>
    );
  }

  if (error && programs.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>Hata: {error}</Text>
        <Pressable style={styles.retryBtn} onPress={refreshPrograms}>
          <Text style={styles.addButtonText}>Tekrar Dene</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Pressable
        style={styles.addButton}
        onPress={() => navigation.navigate('CreateProgram')}
      >
        <AppIcon name="plus" color={colors.onPrimary} size={16} />
        <Text style={styles.addButtonText}>Yeni Program Oluştur</Text>
      </Pressable>

      <FlatList
        data={programs}
        keyExtractor={(item) => item.id}
        refreshing={loading}
        onRefresh={refreshPrograms}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={
          programs.length === 0 ? styles.emptyContainer : styles.list
        }
        ListEmptyComponent={
          <View style={styles.emptyCard}>
            <Text style={styles.emptyTitle}>Henüz program yok</Text>
            <Text style={styles.emptyText}>
              İlk antrenman programını oluşturarak set ve tekrarlarını takip etmeye
              başla.
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <View style={styles.titleWrap}>
                <Text style={styles.cardTitle}>{item.name}</Text>
                <Text style={styles.exerciseCount}>
                  {item.exercises.length} hareket
                </Text>
              </View>
              <Text style={styles.dayBadge}>{item.targetDay}</Text>
            </View>

            <View style={styles.divider} />

            {item.exercises.map((ex) => (
              <View key={ex.id} style={styles.exerciseRow}>
                <Text style={styles.exerciseName}>{ex.name}</Text>
                <Text style={styles.exerciseMeta}>
                  {ex.sets} × {ex.reps}
                </Text>
              </View>
            ))}

            <View style={styles.actionsRow}>
              <Pressable
                style={styles.editPill}
                onPress={() =>
                  navigation.navigate('CreateProgram', { programId: item.id })
                }
              >
                <Text style={styles.editBtnText}>Düzenle</Text>
              </Pressable>

              <Pressable
                style={styles.deletePill}
                onPress={() => handleDelete(item)}
              >
                <Text style={styles.deleteBtnText}>Sil</Text>
              </Pressable>
            </View>
          </View>
        )}
      />
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background, padding: SPACING.md },
    center: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: colors.background,
      padding: SPACING.lg,
    },
    addButton: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      gap: SPACING.sm,
      backgroundColor: colors.primary,
      paddingVertical: 14,
      borderRadius: RADIUS.md,
      marginBottom: SPACING.md,
    },
    retryBtn: {
      backgroundColor: colors.primary,
      paddingVertical: 12,
      paddingHorizontal: 24,
      borderRadius: RADIUS.md,
      marginTop: SPACING.md,
    },
    addButtonText: {
      color: colors.onPrimary,
      fontSize: FONT_SIZES.medium,
      fontWeight: '700',
    },
    list: { paddingBottom: SPACING.lg },
    emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    emptyCard: {
      backgroundColor: colors.card,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: RADIUS.lg,
      padding: SPACING.lg,
      alignItems: 'center',
    },
    emptyTitle: {
      fontSize: FONT_SIZES.medium,
      fontWeight: '700',
      color: colors.text,
      marginBottom: 4,
    },
    emptyText: {
      fontSize: FONT_SIZES.small,
      color: colors.textSecondary,
      textAlign: 'center',
      marginTop: 4,
    },
    errorText: {
      fontSize: FONT_SIZES.medium,
      color: colors.danger,
      textAlign: 'center',
    },
    card: {
      backgroundColor: colors.card,
      padding: SPACING.md,
      borderRadius: RADIUS.lg,
      borderWidth: 1,
      borderColor: colors.border,
      marginBottom: SPACING.sm,
    },
    cardHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      gap: SPACING.sm,
    },
    titleWrap: { flex: 1 },
    cardTitle: {
      fontSize: FONT_SIZES.large,
      fontWeight: '700',
      color: colors.text,
    },
    exerciseCount: {
      fontSize: FONT_SIZES.xs,
      color: colors.textSecondary,
      marginTop: 2,
    },
    dayBadge: {
      backgroundColor: colors.primarySoft,
      color: colors.primary,
      paddingHorizontal: 10,
      paddingVertical: 5,
      borderRadius: RADIUS.pill,
      fontSize: FONT_SIZES.xs,
      fontWeight: '700',
      overflow: 'hidden',
    },
    divider: {
      height: 1,
      backgroundColor: colors.border,
      marginVertical: SPACING.sm,
    },
    exerciseRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: 4,
    },
    exerciseName: {
      flex: 1,
      fontSize: FONT_SIZES.small,
      color: colors.text,
      paddingRight: SPACING.sm,
    },
    exerciseMeta: {
      fontSize: FONT_SIZES.small,
      fontWeight: '600',
      color: colors.textSecondary,
    },
    actionsRow: {
      flexDirection: 'row',
      justifyContent: 'flex-end',
      gap: SPACING.sm,
      marginTop: SPACING.md,
    },
    editPill: {
      backgroundColor: colors.surfaceMuted,
      paddingVertical: 7,
      paddingHorizontal: 14,
      borderRadius: RADIUS.sm,
    },
    deletePill: {
      backgroundColor: colors.dangerSoft,
      paddingVertical: 7,
      paddingHorizontal: 14,
      borderRadius: RADIUS.sm,
    },
    editBtnText: {
      color: colors.text,
      fontSize: FONT_SIZES.small,
      fontWeight: '600',
    },
    deleteBtnText: {
      color: colors.danger,
      fontSize: FONT_SIZES.small,
      fontWeight: '600',
    },
  });
}
