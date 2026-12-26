import React, { useMemo } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { ApiExercise } from '../types';
import { FONT_SIZES, RADIUS, SPACING, ThemeColors } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';

interface ExerciseCardProps {
  exercise: ApiExercise;
  onAddPress: (exercise: ApiExercise) => void;
}

export default function ExerciseCard({ exercise, onAddPress }: ExerciseCardProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Text style={styles.cardTitle}>{exercise.name}</Text>
        <Text style={styles.badge}>{exercise.category}</Text>
      </View>
      <Text style={styles.equipment}>Ekipman: {exercise.equipment}</Text>
      <Text style={styles.description} numberOfLines={2}>
        {exercise.description}
      </Text>
      <Pressable
        style={styles.addProgramBtn}
        onPress={() => onAddPress(exercise)}
      >
        <Text style={styles.addProgramText}>+ Programa Ekle</Text>
      </Pressable>
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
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
      alignItems: 'center',
      marginBottom: 6,
      gap: 8,
    },
    cardTitle: {
      flex: 1,
      fontSize: FONT_SIZES.medium,
      fontWeight: '700',
      color: colors.text,
    },
    badge: {
      backgroundColor: colors.primarySoft,
      color: colors.primary,
      paddingHorizontal: 10,
      paddingVertical: 4,
      borderRadius: RADIUS.pill,
      fontSize: FONT_SIZES.xs,
      fontWeight: '700',
      overflow: 'hidden',
    },
    equipment: {
      fontSize: FONT_SIZES.xs,
      fontWeight: '600',
      color: colors.textSecondary,
      marginBottom: 6,
    },
    description: {
      fontSize: FONT_SIZES.small,
      color: colors.textSecondary,
      lineHeight: 19,
    },
    addProgramBtn: {
      alignSelf: 'flex-end',
      marginTop: SPACING.sm,
      paddingVertical: 7,
      paddingHorizontal: 14,
      borderRadius: RADIUS.sm,
      backgroundColor: colors.primarySoft,
    },
    addProgramText: {
      color: colors.primary,
      fontSize: FONT_SIZES.small,
      fontWeight: '700',
    },
  });
}
