import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  ReactNode,
} from 'react';
import { WorkoutProgram, ProgramExercise } from '../types';
import { useAuth } from './AuthContext';
import {
  fetchUserPrograms,
  createUserProgram,
  updateUserProgram,
  deleteUserProgram,
} from '../services/programService';

interface ProgramContextType {
  programs: WorkoutProgram[];
  loading: boolean;
  error: string | null;
  refreshPrograms: () => Promise<void>;
  addProgram: (
    name: string,
    targetDay: string,
    exercises: ProgramExercise[],
  ) => Promise<void>;
  updateProgram: (
    id: string,
    name: string,
    targetDay: string,
    exercises: ProgramExercise[],
  ) => Promise<void>;
  addExerciseToProgram: (
    programId: string,
    exercise: Omit<ProgramExercise, 'id'>,
  ) => Promise<void>;
  deleteProgram: (id: string) => Promise<void>;
}

const ProgramContext = createContext<ProgramContextType | undefined>(undefined);

export function ProgramProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [programs, setPrograms] = useState<WorkoutProgram[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const refreshPrograms = useCallback(async () => {
    if (!user) {
      setPrograms([]);
      setError(null);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const data = await fetchUserPrograms(user.uid);
      setPrograms(data);
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Programlar yüklenirken hata oluştu.';
      setError(message);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    refreshPrograms();
  }, [refreshPrograms]);

  const addProgram = async (
    name: string,
    targetDay: string,
    exercises: ProgramExercise[],
  ) => {
    if (!user) {
      throw new Error('Program eklemek için giriş yapmalısınız.');
    }
    const created = await createUserProgram(user.uid, name, targetDay, exercises);
    setPrograms((prev) => [created, ...prev]);
  };

  const updateProgram = async (
    id: string,
    name: string,
    targetDay: string,
    exercises: ProgramExercise[],
  ) => {
    await updateUserProgram(id, name, targetDay, exercises);

    setPrograms((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              name: name.trim(),
              targetDay: targetDay.trim(),
              exercises,
            }
          : item,
      ),
    );
  };

  const addExerciseToProgram = async (
    programId: string,
    exercise: Omit<ProgramExercise, 'id'>,
  ) => {
    const target = programs.find((item) => item.id === programId);
    if (!target) {
      throw new Error('Program bulunamadı.');
    }

    const newExercise: ProgramExercise = {
      id: `${Date.now()}-ex`,
      name: exercise.name.trim(),
      sets: exercise.sets,
      reps: exercise.reps,
    };

    const updatedExercises = [...target.exercises, newExercise];
    await updateUserProgram(programId, target.name, target.targetDay, updatedExercises);

    setPrograms((prev) =>
      prev.map((item) =>
        item.id === programId ? { ...item, exercises: updatedExercises } : item,
      ),
    );
  };

  const deleteProgram = async (id: string) => {
    await deleteUserProgram(id);
    setPrograms((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <ProgramContext.Provider
      value={{
        programs,
        loading,
        error,
        refreshPrograms,
        addProgram,
        updateProgram,
        addExerciseToProgram,
        deleteProgram,
      }}
    >
      {children}
    </ProgramContext.Provider>
  );
}

export function usePrograms(): ProgramContextType {
  const context = useContext(ProgramContext);
  if (!context) {
    throw new Error('usePrograms, ProgramProvider içinde kullanılmalıdır.');
  }
  return context;
}