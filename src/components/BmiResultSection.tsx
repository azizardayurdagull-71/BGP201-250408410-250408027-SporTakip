import React, { useMemo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { FONT_SIZES, RADIUS, SPACING, ThemeColors } from '../constants/theme';
import { BmiCategory, BmiResult } from '../types';
import { BMI_REFERENCE_ROWS } from '../utils/bmi';
import { useTheme } from '../context/ThemeContext';

interface BmiResultSectionProps {
  result: BmiResult | null;
}

function getCategoryPalette(category: BmiCategory, colors: ThemeColors) {
  switch (category) {
    case 'Zayıf':
      return { accent: colors.info, soft: colors.infoSoft };
    case 'Normal':
      return { accent: colors.success, soft: colors.successSoft };
    case 'Fazla Kilolu':
      return { accent: colors.warning, soft: colors.warningSoft };
    case 'Obez':
      return { accent: colors.danger, soft: colors.dangerSoft };
  }
}

export default function BmiResultSection({ result }: BmiResultSectionProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const activePalette = result
    ? getCategoryPalette(result.category, colors)
    : null;

  return (
    <>
      {result && activePalette && (
        <View style={styles.resultCard}>
          <Text style={styles.resultLabel}>VKİ SONUCUNUZ</Text>
          <Text style={[styles.resultValue, { color: activePalette.accent }]}>
            {result.value.toFixed(1)}
          </Text>
          <View style={[styles.badge, { backgroundColor: activePalette.soft }]}>
            <Text style={[styles.badgeText, { color: activePalette.accent }]}>
              {result.category}
            </Text>
          </View>
          <View style={styles.idealBox}>
            <Text style={styles.idealText}>
              İdeal Kilo Aralığı: {result.idealMinKg} kg – {result.idealMaxKg} kg
            </Text>
          </View>
          <Text style={styles.adviceText}>{result.advice}</Text>
        </View>
      )}

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Referans Aralıkları</Text>
        {BMI_REFERENCE_ROWS.map((row) => {
          const isActive = result?.category === row.category;
          const palette = getCategoryPalette(row.category, colors);
          return (
            <View
              key={row.category}
              style={[
                styles.tableRow,
                isActive && {
                  borderColor: palette.accent,
                  backgroundColor: palette.soft,
                },
              ]}
            >
              <Text style={[styles.tableCategory, { color: palette.accent }]}>
                {row.category}
              </Text>
              <Text style={styles.tableRange}>{row.range}</Text>
            </View>
          );
        })}
      </View>
    </>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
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
    resultCard: {
      backgroundColor: colors.card,
      borderRadius: RADIUS.lg,
      borderWidth: 1,
      borderColor: colors.border,
      padding: SPACING.md,
      alignItems: 'center',
    },
    resultLabel: {
      fontSize: FONT_SIZES.xs,
      fontWeight: '700',
      letterSpacing: 1,
      color: colors.textSecondary,
    },
    resultValue: {
      fontSize: FONT_SIZES.hero,
      fontWeight: '800',
      marginVertical: 4,
    },
    badge: {
      paddingHorizontal: 14,
      paddingVertical: 6,
      borderRadius: RADIUS.pill,
      marginBottom: SPACING.sm,
    },
    badgeText: { fontSize: FONT_SIZES.small, fontWeight: '700' },
    idealBox: {
      backgroundColor: colors.surfaceMuted,
      paddingHorizontal: 12,
      paddingVertical: 8,
      borderRadius: RADIUS.sm,
      marginBottom: SPACING.sm,
    },
    idealText: {
      fontSize: FONT_SIZES.small,
      fontWeight: '600',
      color: colors.text,
    },
    adviceText: {
      fontSize: FONT_SIZES.small,
      color: colors.textSecondary,
      textAlign: 'center',
    },
    tableRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingVertical: 10,
      paddingHorizontal: 12,
      borderRadius: RADIUS.md,
      borderWidth: 1,
      borderColor: colors.border,
      marginTop: SPACING.sm,
    },
    tableCategory: { fontSize: FONT_SIZES.small, fontWeight: '700' },
    tableRange: { fontSize: FONT_SIZES.small, color: colors.textSecondary },
  });
}
