import {
  collection,
  addDoc,
  getDocs,
  doc,
  updateDoc,
  deleteDoc,
  query,
  where,
} from 'firebase/firestore';
import { db } from './firebase';
import { WorkoutProgram, ProgramExercise } from '../types';

const PROGRAMS_COLLECTION = 'programs';

interface FirestoreProgramData {
  userId: string;
  name: string;
  targetDay: string;
  exercises: ProgramExercise[];
  createdAt: string;
}

export async function fetchUserPrograms(userId: string): Promise<WorkoutProgram[]> {
  const q = query(
    collection(db, PROGRAMS_COLLECTION),
    where('userId', '==', userId),
  );
  const snapshot = await getDocs(q);

  const programs: WorkoutProgram[] = snapshot.docs.map((docSnap) => {
    const data = docSnap.data() as FirestoreProgramData;
    return {
      id: docSnap.id,
      name: data.name,
      targetDay: data.targetDay,
      exercises: data.exercises ?? [],
      createdAt: data.createdAt,
    };
  });

  return programs.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function createUserProgram(
  userId: string,
  name: string,
  targetDay: string,
  exercises: ProgramExercise[],
): Promise<WorkoutProgram> {
  const createdAt = new Date().toISOString();

  const payload: FirestoreProgramData = {
    userId,
    name: name.trim(),
    targetDay: targetDay.trim(),
    exercises,
    createdAt,
  };

  const docRef = await addDoc(collection(db, PROGRAMS_COLLECTION), payload);

  return {
    id: docRef.id,
    name: payload.name,
    targetDay: payload.targetDay,
    exercises: payload.exercises,
    createdAt: payload.createdAt,
  };
}

export async function updateUserProgram(
  programId: string,
  name: string,
  targetDay: string,
  exercises: ProgramExercise[],
): Promise<void> {
  const docRef = doc(db, PROGRAMS_COLLECTION, programId);
  await updateDoc(docRef, {
    name: name.trim(),
    targetDay: targetDay.trim(),
    exercises,
  });
}

export async function deleteUserProgram(programId: string): Promise<void> {
  const docRef = doc(db, PROGRAMS_COLLECTION, programId);
  await deleteDoc(docRef);
}