import { ApiExercise } from '../types';

const API_URL = 'https://wger.de/api/v2/exerciseinfo/?limit=40';

interface WgerTranslation {
  language: number;
  name: string;
  description: string;
}

interface WgerExerciseRaw {
  id: number;
  category: { id: number; name: string };
  equipment: Array<{ id: number; name: string }>;
  translations: WgerTranslation[];
}

interface WgerResponse {
  results: WgerExerciseRaw[];
}

let cachedExercises: ApiExercise[] | null = null;

function stripHtml(html: string): string {
  return html
    .replace(/<[^>]*>?/gm, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export async function fetchExercises(
  forceRefresh = false,
): Promise<ApiExercise[]> {
  if (!forceRefresh && cachedExercises) {
    return cachedExercises;
  }

  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error(`Sunucu hatası: ${response.status}`);
  }

  const data: WgerResponse = await response.json();

  const exercises = data.results
    .map((item) => {
      const enTranslation =
        item.translations.find((t) => t.language === 2) ?? item.translations[0];

      if (!enTranslation || !enTranslation.name) {
        return null;
      }

      return {
        id: item.id,
        name: enTranslation.name,
        category: item.category?.name ?? 'Genel',
        equipment:
          item.equipment.length > 0
            ? item.equipment.map((eq) => eq.name).join(', ')
            : 'Vücut Ağırlığı',
        description: enTranslation.description
          ? stripHtml(enTranslation.description)
          : 'Açıklama bulunmuyor.',
      };
    })
    .filter((ex): ex is ApiExercise => ex !== null);

  cachedExercises = exercises;
  return exercises;
}
