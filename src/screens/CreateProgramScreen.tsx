import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
  ActivityIndicator,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { LIGHT_COLORS, FONT_SIZES, SPACING } from '../constants/theme';
import { validateExerciseItem, validateProgramForm } from '../utils/validation';
import { usePrograms } from '../context/ProgramContext';
import { ApiExercise, ProgramExercise } from '../types';
import ExercisePickerModal from '../components/ExercisePickerModal';
import ExerciseAddForm, { TextInputRef } from '../components/ExerciseAddForm';
import ProgramExerciseList from '../components/ProgramExerciseList';

type Props = NativeStackScreenProps<RootStackParamList, 'CreateProgram'>;

export default function CreateProgramScreen({ navigation, route }: Props) {
  const { programs, addProgram, updateProgram } = usePrograms();
  const programId = route.params?.programId;
  const preselectedExercise = route.params?.preselectedExercise;
  const existingProgram = programs.find((item) => item.id === programId);
  const isEditing = Boolean(existingProgram);

  const [name, setName] = useState(existingProgram?.name ?? '');
  const [targetDay, setTargetDay] = useState(existingProgram?.targetDay ?? '');
  const [exercises, setExercises] = useState<ProgramExercise[]>(
    existingProgram?.exercises ?? [],
  );
  const [exerciseName, setExerciseName] = useState(preselectedExercise ?? '');
  const [sets, setSets] = useState('3');
  const [reps, setReps] = useState('12');
  const [pickerVisible, setPickerVisible] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const dayRef = useRef<TextInputRef>(null);
  const exerciseRef = useRef<TextInputRef>(null);

  useEffect(() => {
    navigation.setOptions({
      title: isEditing ? 'Programı Düzenle' : 'Program Oluştur',
    });
  }, [navigation, isEditing]);

  const handleAddExercise = () => {
    const check = validateExerciseItem(exerciseName, sets, reps);
    if (!check.isValid) {
      setErrorMsg(check.error ?? 'Hareket bilgilerini kontrol edin.');
      return;
    }

    const newItem: ProgramExercise = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name: exerciseName.trim(),
      sets: Number(sets),
      reps: Number(reps),
    };

    setExercises((prev) => [...prev, newItem]);
    setExerciseName('');
    setSets('3');
    setReps('12');
    setErrorMsg(null);
  };

  const handleRemoveExercise = (id: string) => {
    setExercises((prev) => prev.filter((item) => item.id !== id));
  };

  const handleSelectFromApi = (selected: ApiExercise) => {
    setExerciseName(selected.name);
    setPickerVisible(false);
    setErrorMsg(null);
  };

  const handleSave = async () => {
    let finalExercises = [...exercises];

    if (finalExercises.length === 0 && exerciseName.trim()) {
      const exCheck = validateExerciseItem(exerciseName, sets, reps);
      if (!exCheck.isValid) {
        setErrorMsg(exCheck.error ?? 'Hareket bilgilerini kontrol edin.');
        return;
      }
      finalExercises = [
        {
          id: `${Date.now()}-ex`,
          name: exerciseName.trim(),
          sets: Number(sets),
          reps: Number(reps),
        },
      ];
    }

    const result = validateProgramForm(name, targetDay, finalExercises.length);
    if (!result.isValid) {
      setErrorMsg(result.error ?? 'Lütfen alanları kontrol edin.');
      return;
    }

    try {
      setSaving(true);
      setErrorMsg(null);

      if (isEditing && programId) {
        await updateProgram(programId, name, targetDay, finalExercises);
        Alert.alert('Güncellendi', `"${name.trim()}" programı güncellendi.`, [
          { text: 'Tamam', onPress: () => navigation.goBack() },
        ]);
      } else {
        await addProgram(name, targetDay, finalExercises);
        Alert.alert('Başarılı', `"${name.trim()}" programı kaydedildi.`, [
          { text: 'Tamam', onPress: () => navigation.goBack() },
        ]);
      }
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Kaydetme sırasında hata oluştu.';
      setErrorMsg(message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.title}>
          {isEditing ? 'Antrenman Programını Düzenle' : 'Yeni Antrenman Programı'}
        </Text>

        {errorMsg && (
          <View style={styles.errorBox}>
            <Text style={styles.errorText}>{errorMsg}</Text>
          </View>
        )}

        <Text style={styles.label}>Program Adı</Text>
        <TextInput
          style={styles.input}
          placeholder="Örn: Göğüs & Arka Kol"
          placeholderTextColor={LIGHT_COLORS.textSecondary}
          value={name}
          onChangeText={setName}
          returnKeyType="next"
          onSubmitEditing={() => dayRef.current?.focus()}
        />

        <Text style={styles.label}>Hedef Gün</Text>
        <TextInput
          ref={dayRef}
          style={styles.input}
          placeholder="Örn: Pazartesi"
          placeholderTextColor={LIGHT_COLORS.textSecondary}
          value={targetDay}
          onChangeText={setTargetDay}
          returnKeyType="next"
          onSubmitEditing={() => exerciseRef.current?.focus()}
        />

        <ExerciseAddForm
          exerciseName={exerciseName}
          sets={sets}
          reps={reps}
          exerciseInputRef={exerciseRef}
          onChangeExerciseName={setExerciseName}
          onChangeSets={setSets}
          onChangeReps={setReps}
          onOpenPicker={() => setPickerVisible(true)}
          onAddExercise={handleAddExercise}
        />

        <ProgramExerciseList
          exercises={exercises}
          onRemove={handleRemoveExercise}
        />

        <Pressable style={styles.button} onPress={handleSave} disabled={saving}>
          {saving ? (
            <ActivityIndicator color={LIGHT_COLORS.onPrimary} />
          ) : (
            <Text style={styles.buttonText}>
              {isEditing ? 'Değişiklikleri Kaydet' : 'Programı Kaydet'}
            </Text>
          )}
        </Pressable>
      </ScrollView>

      <ExercisePickerModal
        visible={pickerVisible}
        onClose={() => setPickerVisible(false)}
        onSelect={handleSelectFromApi}
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: LIGHT_COLORS.background },
  container: { padding: SPACING.md, paddingBottom: SPACING.lg },
  title: {
    fontSize: FONT_SIZES.large,
    fontWeight: 'bold',
    color: LIGHT_COLORS.text,
    marginBottom: SPACING.sm,
  },
  label: {
    fontSize: FONT_SIZES.small,
    fontWeight: '600',
    color: LIGHT_COLORS.textSecondary,
    marginBottom: 4,
    marginTop: SPACING.sm,
  },
  input: {
    backgroundColor: LIGHT_COLORS.card,
    borderWidth: 1,
    borderColor: LIGHT_COLORS.border,
    borderRadius: 8,
    padding: 12,
    fontSize: FONT_SIZES.medium,
    color: LIGHT_COLORS.text,
  },
  errorBox: {
    backgroundColor: LIGHT_COLORS.card,
    borderWidth: 1,
    borderColor: LIGHT_COLORS.danger,
    padding: 10,
    borderRadius: 8,
    marginBottom: SPACING.sm,
  },
  errorText: { color: LIGHT_COLORS.danger, fontSize: FONT_SIZES.small },
  button: {
    backgroundColor: LIGHT_COLORS.primary,
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: SPACING.lg,
  },
  buttonText: {
    color: LIGHT_COLORS.onPrimary,
    fontSize: FONT_SIZES.medium,
    fontWeight: 'bold',
  },
});
