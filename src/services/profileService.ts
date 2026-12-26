import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db } from './firebase';

const USERS_COLLECTION = 'users';

interface UserProfileDoc {
  photoDataUrl?: string | null;
  updatedAt?: string;
}

export async function fetchUserPhoto(userId: string): Promise<string | null> {
  const docRef = doc(db, USERS_COLLECTION, userId);
  const snapshot = await getDoc(docRef);
  if (!snapshot.exists()) {
    return null;
  }
  const data = snapshot.data() as UserProfileDoc;
  return data.photoDataUrl ?? null;
}

export async function saveUserPhoto(
  userId: string,
  photoDataUrl: string,
): Promise<void> {
  const docRef = doc(db, USERS_COLLECTION, userId);
  await setDoc(
    docRef,
    {
      photoDataUrl,
      updatedAt: new Date().toISOString(),
    },
    { merge: true },
  );
}

export async function deleteUserPhoto(userId: string): Promise<void> {
  const docRef = doc(db, USERS_COLLECTION, userId);
  await setDoc(
    docRef,
    {
      photoDataUrl: null,
      updatedAt: new Date().toISOString(),
    },
    { merge: true },
  );
}
