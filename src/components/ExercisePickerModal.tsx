import React, { useEffect, useState, useMemo } from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  FlatList,
  Pressable,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { fetchExercises } from '../services/api';
import { ApiExercise } from '../types';
import { FONT_SIZES, RADIUS, SPACING, ThemeColors } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';

interface ExercisePickerModalProps {
  visible: boolean;
  onClose: () => void;
  onSelect: (exercise: ApiExercise) => void;
}

export default function ExercisePickerModal({
  visible,
  onClose,
  onSelect,
}: ExercisePickerModalProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  const [exercises, setExercises] = useState<ApiExercise[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState('');

  const loadExercises = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchExercises();
      setExercises(data);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Hareketler yüklenemedi.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (visible && exercises.length === 0) {
      loadExercises();
    }
  }, [visible, exercises.length]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return exercises;
    }
    return exercises.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q),
    );
  }, [exercises, query]);

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Rehberden Hareket Seç</Text>
          <Pressable style={styles.closeBtn} onPress={onClose}>
            <Text style={styles.closeText}>Kapat</Text>
          </Pressable>
        </View>

        <TextInput
          style={styles.searchInput}
          placeholder="Hareket veya kas grubu ara..."
          placeholderTextColor={colors.textSecondary}
          value={query}
          onChangeText={setQuery}
        />

        {loading ? (
          <View style={styles.center}>
            <ActivityIndicator size="large" color={colors.primary} />
            <Text style={styles.infoText}>Hareketler yükleniyor...</Text>
          </View>
        ) : error ? (
          <View style={styles.center}>
            <Text style={styles.errorText}>{error}</Text>
            <Pressable style={styles.retryBtn} onPress={loadExercises}>
              <Text style={styles.retryText}>Tekrar Dene</Text>
            </Pressable>
          </View>
        ) : (
          <FlatList
            data={filtered}
            keyExtractor={(item) => item.id.toString()}
            ListEmptyComponent={
              <Text style={styles.infoText}>Eşleşen hareket bulunamadı.</Text>
            }
            renderItem={({ item }) => (
              <Pressable
                style={styles.itemCard}
                onPress={() => {
                  onSelect(item);
                  setQuery('');
                }}
              >
                <Text style={styles.itemName}>{item.name}</Text>
                <Text style={styles.itemMeta}>
                  {item.category} · {item.equipment}
                </Text>
              </Pressable>
            )}
          />
        )}
      </View>
    </Modal>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background, padding: SPACING.md },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: SPACING.md,
    },
    title: {
      fontSize: FONT_SIZES.large,
      fontWeight: '700',
      color: colors.text,
    },
    closeBtn: {
      backgroundColor: colors.surfaceMuted,
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: RADIUS.sm,
    },
    closeText: {
      fontSize: FONT_SIZES.small,
      color: colors.text,
      fontWeight: '600',
    },
    searchInput: {
      backgroundColor: colors.card,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: RADIUS.md,
      paddingHorizontal: 14,
      paddingVertical: 12,
      fontSize: FONT_SIZES.medium,
      color: colors.text,
      marginBottom: SPACING.md,
    },
    center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    infoText: {
      color: colors.textSecondary,
      fontSize: FONT_SIZES.medium,
      textAlign: 'center',
      marginTop: SPACING.sm,
    },
    errorText: {
      color: colors.danger,
      fontSize: FONT_SIZES.medium,
      marginBottom: SPACING.md,
    },
    retryBtn: {
      backgroundColor: colors.primary,
      paddingHorizontal: 20,
      paddingVertical: 10,
      borderRadius: RADIUS.md,
    },
    retryText: { color: colors.onPrimary, fontWeight: '700' },
    itemCard: {
      backgroundColor: colors.card,
      padding: SPACING.md,
      borderRadius: RADIUS.md,
      borderWidth: 1,
      borderColor: colors.border,
      marginBottom: SPACING.sm,
    },
    itemName: {
      fontSize: FONT_SIZES.medium,
      fontWeight: '700',
      color: colors.text,
    },
    itemMeta: {
      fontSize: FONT_SIZES.small,
      color: colors.textSecondary,
      marginTop: 4,
    },
  });
}
