import React, { useMemo, useRef, ComponentRef } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet } from 'react-native';
import { FONT_SIZES, RADIUS, SPACING, ThemeColors } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';

export type TextInputRef = ComponentRef<typeof TextInput>;

interface ExerciseAddFormProps {
  exerciseName: string;
  sets: string;
  reps: string;
  exerciseInputRef: React.RefObject<TextInputRef | null>;
  onChangeExerciseName: (value: string) => void;
  onChangeSets: (value: string) => void;
  onChangeReps: (value: string) => void;
  onOpenPicker: () => void;
  onAddExercise: () => void;
}

export default function ExerciseAddForm({
  exerciseName,
  sets,
  reps,
  exerciseInputRef,
  onChangeExerciseName,
  onChangeSets,
  onChangeReps,
  onOpenPicker,
  onAddExercise,
}: ExerciseAddFormProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const setsRef = useRef<TextInputRef>(null);
  const repsRef = useRef<TextInputRef>(null);

  return (
    <View style={styles.sectionBox}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Hareket Ekle</Text>
        <Pressable style={styles.apiBtn} onPress={onOpenPicker}>
          <Text style={styles.apiBtnText}>Rehberden Seç</Text>
        </Pressable>
      </View>

      <TextInput
        ref={exerciseInputRef}
        style={styles.input}
        placeholder="Hareket seç veya elle yaz..."
        placeholderTextColor={colors.textSecondary}
        value={exerciseName}
        onChangeText={onChangeExerciseName}
        returnKeyType="next"
        onSubmitEditing={() => setsRef.current?.focus()}
      />

      <View style={styles.row}>
        <View style={styles.half}>
          <Text style={styles.label}>Set</Text>
          <TextInput
            ref={setsRef}
            style={styles.input}
            keyboardType="number-pad"
            value={sets}
            onChangeText={onChangeSets}
            returnKeyType="next"
            onSubmitEditing={() => repsRef.current?.focus()}
          />
        </View>
        <View style={styles.half}>
          <Text style={styles.label}>Tekrar</Text>
          <TextInput
            ref={repsRef}
            style={styles.input}
            keyboardType="number-pad"
            value={reps}
            onChangeText={onChangeReps}
            returnKeyType="done"
            onSubmitEditing={onAddExercise}
          />
        </View>
      </View>

      <Pressable style={styles.addExBtn} onPress={onAddExercise}>
        <Text style={styles.addExBtnText}>+ Hareketi Listeye Ekle</Text>
      </Pressable>
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    sectionBox: {
      backgroundColor: colors.card,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: RADIUS.lg,
      padding: SPACING.md,
      marginTop: SPACING.md,
    },
    sectionHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: SPACING.sm,
    },
    sectionTitle: {
      fontSize: FONT_SIZES.medium,
      fontWeight: '700',
      color: colors.text,
    },
    apiBtn: {
      backgroundColor: colors.primarySoft,
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: RADIUS.pill,
    },
    apiBtnText: {
      color: colors.primary,
      fontSize: FONT_SIZES.xs,
      fontWeight: '700',
    },
    label: {
      fontSize: FONT_SIZES.small,
      fontWeight: '600',
      color: colors.textSecondary,
      marginBottom: 4,
      marginTop: SPACING.sm,
    },
    input: {
      backgroundColor: colors.surfaceMuted,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: RADIUS.md,
      paddingHorizontal: 14,
      paddingVertical: 11,
      fontSize: FONT_SIZES.medium,
      color: colors.text,
    },
    row: { flexDirection: 'row', gap: SPACING.md },
    half: { flex: 1 },
    addExBtn: {
      borderWidth: 1,
      borderColor: colors.primary,
      backgroundColor: colors.primarySoft,
      paddingVertical: 11,
      borderRadius: RADIUS.md,
      alignItems: 'center',
      marginTop: SPACING.md,
    },
    addExBtnText: {
      color: colors.primary,
      fontSize: FONT_SIZES.small,
      fontWeight: '700',
    },
  });
}
