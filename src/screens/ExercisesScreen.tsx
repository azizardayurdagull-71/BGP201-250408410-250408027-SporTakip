import React, { useEffect, useState, useMemo } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  ActivityIndicator,
  Pressable,
  ScrollView,
  Alert,
  StyleSheet,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { fetchExercises } from '../services/api';
import { usePrograms } from '../context/ProgramContext';
import { useTheme } from '../context/ThemeContext';
import { ApiExercise } from '../types';
import { FONT_SIZES, RADIUS, SPACING, ThemeColors } from '../constants/theme';
import ExerciseCard from '../components/ExerciseCard';
import AddToProgramModal from '../components/AddToProgramModal';

type NavProp = NativeStackNavigationProp<RootStackParamList>;

export default function ExercisesScreen() {
  const navigation = useNavigation<NavProp>();
  const { programs, addExerciseToProgram } = usePrograms();
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  const [exercises, setExercises] = useState<ApiExercise[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Tümü');
  const [selectedExercise, setSelectedExercise] = useState<ApiExercise | null>(null);
  const [saving, setSaving] = useState(false);

  const loadData = async (isRefresh = false) => {
    try {
      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }
      setError(null);
      const data = await fetchExercises(isRefresh);
      setExercises(data);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Veriler alınamadı.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(exercises.map((item) => item.category)));
    return ['Tümü', ...unique];
  }, [exercises]);

  const filteredExercises = useMemo(() => {
    const queryLower = searchQuery.trim().toLowerCase();
    return exercises.filter((item) => {
      const matchesCategory =
        selectedCategory === 'Tümü' || item.category === selectedCategory;
      const matchesSearch = item.name.toLowerCase().includes(queryLower);
      return matchesCategory && matchesSearch;
    });
  }, [exercises, selectedCategory, searchQuery]);

  const handleAddToProgram = async (programId: string, programName: string) => {
    if (!selectedExercise) {
      return;
    }
    try {
      setSaving(true);
      await addExerciseToProgram(programId, {
        name: selectedExercise.name,
        sets: 3,
        reps: 12,
      });
      const addedName = selectedExercise.name;
      setSelectedExercise(null);
      Alert.alert(
        'Eklendi',
        `"${addedName}" hareketi "${programName}" programına (3 set × 12 tekrar) eklendi.`,
      );
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Hareket eklenirken hata oluştu.';
      Alert.alert('Hata', message);
    } finally {
      setSaving(false);
    }
  };

  const handleCreateWithExercise = () => {
    if (!selectedExercise) {
      return;
    }
    const name = selectedExercise.name;
    setSelectedExercise(null);
    navigation.navigate('CreateProgram', { preselectedExercise: name });
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={styles.infoText}>Hareketler yükleniyor...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>Hata: {error}</Text>
        <Pressable style={styles.retryBtn} onPress={() => loadData(true)}>
          <Text style={styles.retryBtnText}>Tekrar Dene</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.searchInput}
        placeholder="Hareket ara (ör. Bench, Squat)..."
        placeholderTextColor={colors.textSecondary}
        value={searchQuery}
        onChangeText={setSearchQuery}
      />

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.chipScroll}
        contentContainerStyle={styles.chipContainer}
      >
        {categories.map((cat) => {
          const isActive = cat === selectedCategory;
          return (
            <Pressable
              key={cat}
              style={[styles.chip, isActive && styles.chipActive]}
              onPress={() => setSelectedCategory(cat)}
            >
              <Text style={[styles.chipText, isActive && styles.chipTextActive]}>
                {cat}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      <FlatList
        data={filteredExercises}
        keyExtractor={(item) => item.id.toString()}
        refreshing={refreshing}
        onRefresh={() => loadData(true)}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={
          filteredExercises.length === 0 ? styles.center : styles.list
        }
        ListEmptyComponent={
          <Text style={styles.infoText}>Aramanızla eşleşen hareket bulunamadı.</Text>
        }
        renderItem={({ item }) => (
          <ExerciseCard exercise={item} onAddPress={setSelectedExercise} />
        )}
      />

      <AddToProgramModal
        exercise={selectedExercise}
        programs={programs}
        saving={saving}
        onSelectProgram={handleAddToProgram}
        onCreateNewProgram={handleCreateWithExercise}
        onClose={() => setSelectedExercise(null)}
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
    searchInput: {
      backgroundColor: colors.card,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: RADIUS.md,
      paddingHorizontal: 14,
      paddingVertical: 12,
      fontSize: FONT_SIZES.medium,
      color: colors.text,
      marginBottom: SPACING.sm,
    },
    chipScroll: { maxHeight: 44, marginBottom: SPACING.sm },
    chipContainer: { gap: SPACING.sm, alignItems: 'center' },
    chip: {
      backgroundColor: colors.card,
      borderWidth: 1,
      borderColor: colors.border,
      paddingHorizontal: 14,
      paddingVertical: 8,
      borderRadius: RADIUS.pill,
    },
    chipActive: { backgroundColor: colors.primary, borderColor: colors.primary },
    chipText: { fontSize: FONT_SIZES.small, color: colors.text, fontWeight: '600' },
    chipTextActive: { color: colors.onPrimary },
    list: { paddingBottom: SPACING.lg },
    infoText: {
      marginTop: SPACING.sm,
      color: colors.textSecondary,
      fontSize: FONT_SIZES.medium,
    },
    errorText: {
      color: colors.danger,
      fontSize: FONT_SIZES.medium,
      marginBottom: SPACING.md,
      textAlign: 'center',
    },
    retryBtn: {
      backgroundColor: colors.primary,
      paddingHorizontal: 20,
      paddingVertical: 10,
      borderRadius: RADIUS.md,
    },
    retryBtnText: {
      color: colors.onPrimary,
      fontWeight: '700',
      fontSize: FONT_SIZES.small,
    },
  });
}
