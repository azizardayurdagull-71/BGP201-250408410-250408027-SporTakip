import React, { useMemo, useRef, useState, ComponentRef } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
} from 'react-native';
import { FONT_SIZES, RADIUS, SPACING, ThemeColors } from '../constants/theme';
import { BmiResult } from '../types';
import { validateBmiInputs } from '../utils/validation';
import { calculateBmi } from '../utils/bmi';
import { useTheme } from '../context/ThemeContext';
import BmiResultSection from '../components/BmiResultSection';

type InputRef = ComponentRef<typeof TextInput>;

export default function BmiScreen() {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  const [heightCm, setHeightCm] = useState('');
  const [weightKg, setWeightKg] = useState('');
  const [result, setResult] = useState<BmiResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const weightRef = useRef<InputRef>(null);

  const handleCalculate = () => {
    const check = validateBmiInputs(heightCm, weightKg);
    if (!check.isValid) {
      setError(check.error ?? 'Lütfen geçerli değerler girin.');
      setResult(null);
      return;
    }

    const parsedHeight = Number(heightCm.replace(',', '.'));
    const parsedWeight = Number(weightKg.replace(',', '.'));
    setError(null);
    setResult(calculateBmi(parsedHeight, parsedWeight));
  };

  const handleReset = () => {
    setHeightCm('');
    setWeightKg('');
    setResult(null);
    setError(null);
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Ölçüm Bilgileri</Text>
          <Text style={styles.subtitle}>
            Boy ve kilo değerlerini girerek VKİ ve ideal kilo aralığını öğren.
          </Text>

          {error && (
            <View style={styles.errorBox}>
              <Text style={styles.errorText}>{error}</Text>
            </View>
          )}

          <View style={styles.inputRow}>
            <View style={styles.half}>
              <Text style={styles.label}>Boy (cm)</Text>
              <TextInput
                style={styles.input}
                placeholder="175"
                placeholderTextColor={colors.textSecondary}
                keyboardType="decimal-pad"
                value={heightCm}
                onChangeText={setHeightCm}
                returnKeyType="next"
                onSubmitEditing={() => weightRef.current?.focus()}
              />
            </View>
            <View style={styles.half}>
              <Text style={styles.label}>Kilo (kg)</Text>
              <TextInput
                ref={weightRef}
                style={styles.input}
                placeholder="72"
                placeholderTextColor={colors.textSecondary}
                keyboardType="decimal-pad"
                value={weightKg}
                onChangeText={setWeightKg}
                returnKeyType="done"
                onSubmitEditing={handleCalculate}
              />
            </View>
          </View>

          <View style={styles.buttonRow}>
            <Pressable style={styles.primaryButton} onPress={handleCalculate}>
              <Text style={styles.primaryButtonText}>Hesapla</Text>
            </Pressable>
            <Pressable style={styles.secondaryButton} onPress={handleReset}>
              <Text style={styles.secondaryButtonText}>Temizle</Text>
            </Pressable>
          </View>
        </View>

        <BmiResultSection result={result} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    flex: { flex: 1, backgroundColor: colors.background },
    container: { padding: SPACING.md, paddingBottom: SPACING.lg, gap: SPACING.md },
    card: {
      backgroundColor: colors.card,
      borderRadius: RADIUS.lg,
      borderWidth: 1,
      borderColor: colors.border,
      padding: SPACING.md,
    },
    sectionTitle: {
      fontSize: FONT_SIZES.medium,
      fontWeight: '700',
      color: colors.text,
      marginBottom: 4,
    },
    subtitle: {
      fontSize: FONT_SIZES.small,
      color: colors.textSecondary,
      marginBottom: SPACING.md,
    },
    errorBox: {
      backgroundColor: colors.dangerSoft,
      borderRadius: RADIUS.sm,
      padding: 10,
      marginBottom: SPACING.sm,
    },
    errorText: { color: colors.danger, fontSize: FONT_SIZES.small },
    inputRow: { flexDirection: 'row', gap: SPACING.md },
    half: { flex: 1 },
    label: {
      fontSize: FONT_SIZES.small,
      fontWeight: '600',
      color: colors.textSecondary,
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
    buttonRow: { flexDirection: 'row', gap: SPACING.sm, marginTop: SPACING.md },
    primaryButton: {
      flex: 2,
      backgroundColor: colors.primary,
      paddingVertical: 14,
      borderRadius: RADIUS.md,
      alignItems: 'center',
    },
    primaryButtonText: {
      color: colors.onPrimary,
      fontSize: FONT_SIZES.medium,
      fontWeight: '700',
    },
    secondaryButton: {
      flex: 1,
      backgroundColor: colors.surfaceMuted,
      paddingVertical: 14,
      borderRadius: RADIUS.md,
      alignItems: 'center',
    },
    secondaryButtonText: {
      color: colors.text,
      fontSize: FONT_SIZES.medium,
      fontWeight: '600',
    },
  });
}
