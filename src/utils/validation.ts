import { ValidationResult } from '../types';

export function validateEmail(email: string): ValidationResult {
  const trimmed = email.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!trimmed) {
    return { isValid: false, error: 'E-posta adresi boş bırakılamaz.' };
  }
  if (!emailRegex.test(trimmed)) {
    return { isValid: false, error: 'Geçerli bir e-posta adresi girin.' };
  }
  return { isValid: true };
}

export function validatePassword(password: string): ValidationResult {
  if (password.length < 6) {
    return { isValid: false, error: 'Şifre en az 6 karakter olmalıdır.' };
  }
  return { isValid: true };
}

export function validateExerciseItem(
  exerciseName: string,
  sets: string,
  reps: string,
): ValidationResult {
  if (!exerciseName.trim()) {
    return { isValid: false, error: 'Hareket adı boş bırakılamaz.' };
  }
  const setNum = Number(sets);
  const repNum = Number(reps);
  if (isNaN(setNum) || setNum <= 0 || setNum > 20) {
    return { isValid: false, error: 'Set sayısı 1 ile 20 arasında olmalıdır.' };
  }
  if (isNaN(repNum) || repNum <= 0 || repNum > 100) {
    return { isValid: false, error: 'Tekrar sayısı 1 ile 100 arasında olmalıdır.' };
  }
  return { isValid: true };
}

export function validateProgramForm(
  name: string,
  targetDay: string,
  exercisesCount: number,
): ValidationResult {
  if (name.trim().length < 3) {
    return { isValid: false, error: 'Program adı en az 3 karakter olmalıdır.' };
  }
  if (!targetDay.trim()) {
    return { isValid: false, error: 'Hedef gün boş bırakılamaz (ör. Pazartesi).' };
  }
  if (exercisesCount === 0) {
    return { isValid: false, error: 'Programa en az bir hareket eklemelisiniz.' };
  }
  return { isValid: true };
}

export function validateBmiInputs(
  heightCm: string,
  weightKg: string,
): ValidationResult {
  const height = Number(heightCm.replace(',', '.'));
  const weight = Number(weightKg.replace(',', '.'));

  if (!heightCm.trim() || isNaN(height) || height < 50 || height > 250) {
    return { isValid: false, error: 'Boy değeri 50 ile 250 cm arasında olmalıdır.' };
  }
  if (!weightKg.trim() || isNaN(weight) || weight < 20 || weight > 300) {
    return { isValid: false, error: 'Kilo değeri 20 ile 300 kg arasında olmalıdır.' };
  }
  return { isValid: true };
}