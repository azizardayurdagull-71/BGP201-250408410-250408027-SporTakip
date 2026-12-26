import React, { useMemo } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { ProgramExercise } from '../types';
import { FONT_SIZES, RADIUS, SPACING, ThemeColors } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';

interface ProgramExerciseListProps {
  exercises: ProgramExercise[];
  onRemove: (id: string) => void;
}

export default function ProgramExerciseList({
  exercises,
  onRemove,
}: ProgramExerciseListProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  return (
    <View style={styles.wrap}>
      <Text style={styles.label}>Eklenen Hareketler ({exercises.length})</Text>
      {exercises.length === 0 ? (
        <Text style={styles.emptyExText}>
          Henüz hareket eklenmedi. Yukarıdan seçerek ekleyebilirsin.
        </Text>
      ) : (
        exercises.map((item) => (
          <View key={item.id} style={styles.exCard}>
            <View style={styles.exInfo}>
              <Text style={styles.exName}>{item.name}</Text>
              <Text style={styles.exMeta}>
                {item.sets} set × {item.reps} tekrar
              </Text>
            </View>
            <Pressable
              style={styles.removeBtn}
              onPress={() => onRemove(item.id)}
            >
              <Text style={styles.removeText}>Kaldır</Text>
            </Pressable>
          </View>
        ))
      )}
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    wrap: { marginTop: SPACING.md },
    label: {
      fontSize: FONT_SIZES.small,
      fontWeight: '700',
      color: colors.textSecondary,
      marginBottom: SPACING.xs,
    },
    emptyExText: {
      fontSize: FONT_SIZES.small,
      color: colors.textSecondary,
      marginTop: 4,
    },
    exCard: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      backgroundColor: colors.card,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: RADIUS.md,
      padding: 12,
      marginTop: SPACING.sm,
    },
    exInfo: { flex: 1, paddingRight: SPACING.sm },
    exName: {
      fontSize: FONT_SIZES.medium,
      fontWeight: '600',
      color: colors.text,
    },
    exMeta: {
      fontSize: FONT_SIZES.small,
      color: colors.textSecondary,
      marginTop: 2,
    },
    removeBtn: {
      backgroundColor: colors.dangerSoft,
      paddingHorizontal: 10,
      paddingVertical: 6,
      borderRadius: RADIUS.sm,
    },
    removeText: {
      color: colors.danger,
      fontSize: FONT_SIZES.xs,
      fontWeight: '700',
    },
  });
}
