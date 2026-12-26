import React, { useMemo } from 'react';
import {
  Modal,
  View,
  Text,
  Pressable,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { ApiExercise, WorkoutProgram } from '../types';
import { FONT_SIZES, RADIUS, SPACING, ThemeColors } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';

interface AddToProgramModalProps {
  exercise: ApiExercise | null;
  programs: WorkoutProgram[];
  saving: boolean;
  onSelectProgram: (programId: string, programName: string) => void;
  onCreateNewProgram: () => void;
  onClose: () => void;
}

export default function AddToProgramModal({
  exercise,
  programs,
  saving,
  onSelectProgram,
  onCreateNewProgram,
  onClose,
}: AddToProgramModalProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  return (
    <Modal
      visible={exercise !== null}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalCard}>
          <Text style={styles.modalTitle}>{exercise?.name}</Text>
          <Text style={styles.modalSubtitle}>
            Mevcut bir programa ekle (3×12) veya yeni program başlat:
          </Text>

          {saving ? (
            <ActivityIndicator size="large" color={colors.primary} />
          ) : (
            <>
              {programs.map((prog) => (
                <Pressable
                  key={prog.id}
                  style={styles.modalOption}
                  onPress={() => onSelectProgram(prog.id, prog.name)}
                >
                  <Text style={styles.modalOptionTitle}>{prog.name}</Text>
                  <Text style={styles.modalOptionDay}>{prog.targetDay}</Text>
                </Pressable>
              ))}

              <Pressable style={styles.newProgBtn} onPress={onCreateNewProgram}>
                <Text style={styles.newProgBtnText}>
                  + Bu Hareketle Yeni Program Oluştur
                </Text>
              </Pressable>

              <Pressable style={styles.cancelBtn} onPress={onClose}>
                <Text style={styles.cancelText}>Vazgeç</Text>
              </Pressable>
            </>
          )}
        </View>
      </View>
    </Modal>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    modalOverlay: {
      flex: 1,
      backgroundColor: colors.overlay,
      justifyContent: 'center',
      padding: SPACING.lg,
    },
    modalCard: {
      backgroundColor: colors.card,
      borderRadius: RADIUS.lg,
      borderWidth: 1,
      borderColor: colors.border,
      padding: SPACING.md,
    },
    modalTitle: {
      fontSize: FONT_SIZES.large,
      fontWeight: '700',
      color: colors.text,
    },
    modalSubtitle: {
      fontSize: FONT_SIZES.small,
      color: colors.textSecondary,
      marginTop: 4,
      marginBottom: SPACING.md,
    },
    modalOption: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: 12,
      borderRadius: RADIUS.md,
      backgroundColor: colors.surfaceMuted,
      borderWidth: 1,
      borderColor: colors.border,
      marginBottom: SPACING.sm,
    },
    modalOptionTitle: {
      fontSize: FONT_SIZES.medium,
      fontWeight: '600',
      color: colors.text,
    },
    modalOptionDay: {
      fontSize: FONT_SIZES.xs,
      fontWeight: '700',
      color: colors.primary,
    },
    newProgBtn: {
      backgroundColor: colors.primary,
      padding: 13,
      borderRadius: RADIUS.md,
      alignItems: 'center',
      marginTop: 4,
    },
    newProgBtnText: {
      color: colors.onPrimary,
      fontWeight: '700',
      fontSize: FONT_SIZES.small,
    },
    cancelBtn: { alignItems: 'center', paddingVertical: 10, marginTop: 4 },
    cancelText: {
      color: colors.textSecondary,
      fontSize: FONT_SIZES.small,
      fontWeight: '600',
    },
  });
}
