import { BmiCategory, BmiResult } from '../types';

export interface BmiReferenceRow {
  category: BmiCategory;
  range: string;
}

export const BMI_REFERENCE_ROWS: BmiReferenceRow[] = [
  { category: 'Zayıf', range: '< 18.5' },
  { category: 'Normal', range: '18.5 - 24.9' },
  { category: 'Fazla Kilolu', range: '25.0 - 29.9' },
  { category: 'Obez', range: '>= 30.0' },
];

export function calculateBmi(heightCm: number, weightKg: number): BmiResult {
  const heightMeters = heightCm / 100;
  const rawBmi = weightKg / (heightMeters * heightMeters);
  const value = Number(rawBmi.toFixed(1));

  const idealMinKg = Number((18.5 * heightMeters * heightMeters).toFixed(1));
  const idealMaxKg = Number((24.9 * heightMeters * heightMeters).toFixed(1));

  let category: BmiCategory;
  let advice: string;

  if (value < 18.5) {
    category = 'Zayıf';
    advice = 'Sağlıklı kilo artışı için direnç antrenmanı ve dengeli kalori alımı önerilir.';
  } else if (value < 25) {
    category = 'Normal';
    advice = 'İdeal aralıktasınız. Mevcut formunuzu korumak için düzenli egzersize devam edin.';
  } else if (value < 30) {
    category = 'Fazla Kilolu';
    advice = 'Kardiyo ve kuvvet antrenmanlarını dengeli beslenme ile desteklemeniz faydalı olur.';
  } else {
    category = 'Obez';
    advice = 'Düşük etkili düzenli egzersizler ve bir uzman eşliğinde beslenme planı önerilir.';
  }

  return { value, category, advice, idealMinKg, idealMaxKg };
}
