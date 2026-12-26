import React, { useMemo } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { FONT_SIZES, RADIUS, SPACING, ThemeColors } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';
import AppIcon from './AppIcon';

interface HomeSummaryCardProps {
  programCount: number;
  exerciseCount: number;
  onCreatePress: () => void;
}

export default function HomeSummaryCard({
  programCount,
  exerciseCount,
  onCreatePress,
}: HomeSummaryCardProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  return (
    <View style={styles.heroCard}>
      <Text style={styles.heroLabel}>ANTRENMAN ÖZETİ</Text>
      <View style={styles.statsRow}>
        <View style={styles.statBlock}>
          <Text style={styles.statNumber}>{programCount}</Text>
          <Text style={styles.statCaption}>Program</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statBlock}>
          <Text style={styles.statNumber}>{exerciseCount}</Text>
          <Text style={styles.statCaption}>Toplam Hareket</Text>
        </View>
      </View>

      <Pressable
        style={({ pressed }) => [styles.heroCta, pressed && styles.pressed]}
        onPress={onCreatePress}
      >
        <AppIcon name="plus" color={colors.onPrimary} size={16} />
        <Text style={styles.heroCtaText}>Yeni Program Oluştur</Text>
      </Pressable>
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    heroCard: {
      backgroundColor: colors.heroCard,
      borderRadius: RADIUS.lg,
      padding: SPACING.md,
      marginBottom: SPACING.lg,
    },
    heroLabel: {
      fontSize: FONT_SIZES.xs,
      fontWeight: '700',
      letterSpacing: 1,
      color: colors.heroTextSecondary,
      marginBottom: SPACING.sm,
    },
    statsRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: SPACING.md,
    },
    statBlock: { flex: 1 },
    statNumber: {
      fontSize: FONT_SIZES.hero,
      fontWeight: '800',
      color: colors.heroText,
    },
    statCaption: {
      fontSize: FONT_SIZES.small,
      color: colors.heroTextSecondary,
    },
    statDivider: {
      width: 1,
      height: 40,
      backgroundColor: colors.border,
      marginHorizontal: SPACING.md,
      opacity: 0.35,
    },
    heroCta: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      gap: SPACING.sm,
      backgroundColor: colors.primary,
      paddingVertical: 12,
      borderRadius: RADIUS.md,
    },
    heroCtaText: {
      color: colors.onPrimary,
      fontSize: FONT_SIZES.medium,
      fontWeight: '700',
    },
    pressed: { opacity: 0.84, transform: [{ scale: 0.985 }] },
  });
}
