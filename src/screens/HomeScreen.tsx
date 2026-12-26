import React, { useMemo } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CompositeNavigationProp, useNavigation } from '@react-navigation/native';
import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { MainTabParamList, RootStackParamList } from '../navigation/types';
import { FONT_SIZES, RADIUS, SPACING, ThemeColors } from '../constants/theme';
import { useAuth } from '../context/AuthContext';
import { usePrograms } from '../context/ProgramContext';
import { useTheme } from '../context/ThemeContext';
import AppIcon, { IconName } from '../components/AppIcon';
import HomeSummaryCard from '../components/HomeSummaryCard';

type HomeNavProp = CompositeNavigationProp<
  BottomTabNavigationProp<MainTabParamList, 'Home'>,
  NativeStackNavigationProp<RootStackParamList>
>;

interface QuickActionItem {
  id: string;
  title: string;
  subtitle: string;
  icon: IconName;
  iconColor: string;
  badgeBg: string;
  onPress: () => void;
}

const TURKISH_DAYS = [
  'PAZAR',
  'PAZARTESİ',
  'SALI',
  'ÇARŞAMBA',
  'PERŞEMBE',
  'CUMA',
  'CUMARTESİ',
];

export default function HomeScreen() {
  const navigation = useNavigation<HomeNavProp>();
  const insets = useSafeAreaInsets();
  const { user } = useAuth();
  const { programs } = usePrograms();
  const { colors, isDark, toggleTheme } = useTheme();
  const styles = useMemo(
    () => createStyles(colors, insets.top),
    [colors, insets.top],
  );

  const rawName = user?.email ? user.email.split('@')[0] : 'Sporcu';
  const displayName = rawName.charAt(0).toUpperCase() + rawName.slice(1);
  const todayLabel = TURKISH_DAYS[new Date().getDay()];
  const totalExercises = programs.reduce(
    (sum, program) => sum + program.exercises.length,
    0,
  );
  const recentPrograms = programs.slice(0, 2);

  const quickActions: QuickActionItem[] = [
    {
      id: 'programs',
      title: 'Programlar',
      subtitle: `${programs.length} kayıtlı plan`,
      icon: 'programs',
      iconColor: colors.primary,
      badgeBg: colors.primarySoft,
      onPress: () => navigation.navigate('Programs'),
    },
    {
      id: 'exercises',
      title: 'Hareketler',
      subtitle: 'Egzersiz rehberi',
      icon: 'exercises',
      iconColor: colors.success,
      badgeBg: colors.successSoft,
      onPress: () => navigation.navigate('Exercises'),
    },
    {
      id: 'bmi',
      title: 'VKİ Hesapla',
      subtitle: 'Boy & kilo analizi',
      icon: 'bmi',
      iconColor: colors.warning,
      badgeBg: colors.warningSoft,
      onPress: () => navigation.navigate('Bmi'),
    },
    {
      id: 'profile',
      title: 'Profil',
      subtitle: 'Hesap & görünüm',
      icon: 'profile',
      iconColor: colors.info,
      badgeBg: colors.infoSoft,
      onPress: () => navigation.navigate('Profile'),
    },
  ];

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.topBar}>
        <View>
          <Text style={styles.kicker}>{todayLabel} · SPORTAKİP</Text>
          <Text style={styles.greeting}>Merhaba, {displayName}</Text>
        </View>
        <Pressable
          style={styles.themeButton}
          onPress={toggleTheme}
          accessibilityLabel="Temayı değiştir"
        >
          <AppIcon
            name={isDark ? 'sun' : 'moon'}
            color={colors.text}
            size={20}
          />
        </Pressable>
      </View>

      <HomeSummaryCard
        programCount={programs.length}
        exerciseCount={totalExercises}
        onCreatePress={() => navigation.navigate('CreateProgram')}
      />

      <Text style={styles.sectionTitle}>Hızlı Erişim</Text>
      <View style={styles.grid}>
        {quickActions.map((item) => (
          <Pressable
            key={item.id}
            onPress={item.onPress}
            style={({ pressed }) => [styles.actionCard, pressed && styles.pressed]}
          >
            <View style={[styles.iconWrap, { backgroundColor: item.badgeBg }]}>
              <AppIcon name={item.icon} color={item.iconColor} size={22} />
            </View>
            <Text style={styles.actionTitle}>{item.title}</Text>
            <Text style={styles.actionSubtitle}>{item.subtitle}</Text>
          </Pressable>
        ))}
      </View>

      {recentPrograms.length > 0 && (
        <View style={styles.recentSection}>
          <View style={styles.recentHeader}>
            <Text style={styles.sectionTitle}>Son Programların</Text>
            <Pressable onPress={() => navigation.navigate('Programs')}>
              <Text style={styles.seeAllText}>Tümü</Text>
            </Pressable>
          </View>
          {recentPrograms.map((prog) => (
            <Pressable
              key={prog.id}
              style={({ pressed }) => [
                styles.recentRow,
                pressed && styles.pressed,
              ]}
              onPress={() =>
                navigation.navigate('CreateProgram', { programId: prog.id })
              }
            >
              <View style={styles.recentInfo}>
                <Text style={styles.recentName}>{prog.name}</Text>
                <Text style={styles.recentMeta}>
                  {prog.exercises.length} hareket
                </Text>
              </View>
              <Text style={styles.dayPill}>{prog.targetDay}</Text>
            </Pressable>
          ))}
        </View>
      )}
    </ScrollView>
  );
}

function createStyles(colors: ThemeColors, topInset: number) {
  return StyleSheet.create({
    screen: { flex: 1, backgroundColor: colors.background },
    container: {
      paddingTop: topInset + SPACING.md,
      paddingHorizontal: SPACING.md,
      paddingBottom: SPACING.lg,
    },
    topBar: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: SPACING.md,
    },
    kicker: {
      fontSize: FONT_SIZES.xs,
      fontWeight: '700',
      letterSpacing: 1,
      color: colors.primary,
    },
    greeting: {
      fontSize: FONT_SIZES.title,
      fontWeight: '800',
      color: colors.text,
      marginTop: 2,
    },
    themeButton: {
      width: 42,
      height: 42,
      borderRadius: RADIUS.md,
      backgroundColor: colors.card,
      borderWidth: 1,
      borderColor: colors.border,
      justifyContent: 'center',
      alignItems: 'center',
    },
    sectionTitle: {
      fontSize: FONT_SIZES.medium,
      fontWeight: '700',
      color: colors.text,
      marginBottom: SPACING.sm,
    },
    grid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      rowGap: SPACING.sm,
    },
    actionCard: {
      width: '48.5%',
      backgroundColor: colors.card,
      borderRadius: RADIUS.lg,
      borderWidth: 1,
      borderColor: colors.border,
      padding: SPACING.md,
    },
    iconWrap: {
      width: 44,
      height: 44,
      borderRadius: RADIUS.md,
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: SPACING.sm,
    },
    actionTitle: {
      fontSize: FONT_SIZES.medium,
      fontWeight: '700',
      color: colors.text,
    },
    actionSubtitle: {
      fontSize: FONT_SIZES.small,
      color: colors.textSecondary,
      marginTop: 2,
    },
    recentSection: { marginTop: SPACING.lg },
    recentHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    seeAllText: {
      fontSize: FONT_SIZES.small,
      fontWeight: '700',
      color: colors.primary,
      marginBottom: SPACING.sm,
    },
    recentRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      backgroundColor: colors.card,
      borderRadius: RADIUS.md,
      borderWidth: 1,
      borderColor: colors.border,
      padding: SPACING.md,
      marginBottom: SPACING.sm,
    },
    recentInfo: { flex: 1, paddingRight: SPACING.sm },
    recentName: {
      fontSize: FONT_SIZES.medium,
      fontWeight: '700',
      color: colors.text,
    },
    recentMeta: {
      fontSize: FONT_SIZES.small,
      color: colors.textSecondary,
      marginTop: 2,
    },
    dayPill: {
      backgroundColor: colors.primarySoft,
      color: colors.primary,
      fontSize: FONT_SIZES.xs,
      fontWeight: '700',
      paddingHorizontal: 10,
      paddingVertical: 5,
      borderRadius: RADIUS.pill,
      overflow: 'hidden',
    },
    pressed: { opacity: 0.84, transform: [{ scale: 0.985 }] },
  });
}
