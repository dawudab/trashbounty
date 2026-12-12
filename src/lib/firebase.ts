import { initializeApp, getApps, type FirebaseApp } from 'firebase/app';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

/** Named Firestore (Enterprise edition, europe-west1) database used by the app. */
const FIRESTORE_DATABASE_ID = import.meta.env.VITE_FIRESTORE_DATABASE_ID || 'trashbounty';

export const isFirebaseConfigured = Boolean(firebaseConfig.apiKey && firebaseConfig.projectId);

let app: FirebaseApp | null = null;

export const getFirebaseApp = (): FirebaseApp => {
  if (!isFirebaseConfigured) throw new Error('Firebase is not configured (missing VITE_FIREBASE_* env vars).');
  if (!app) app = getApps()[0] ?? initializeApp(firebaseConfig);
  return app;
};

export interface CityApplication {
  fullName: string;
  email: string;
  phone: string;
  cityCountry: string;
  roleType: string;
  collaboration: string;
  readinessGates: string[];
  payoutMethod: string;
  budgetScope: string;
  challengeDetails: string;
  language: string;
}

/** Saves a city launch application to Firestore. Firestore is loaded on demand to keep the main bundle small. */
export const submitCityApplication = async (data: CityApplication): Promise<string> => {
  const { getFirestore, collection, addDoc, serverTimestamp } = await import('firebase/firestore');
  const db = getFirestore(getFirebaseApp(), FIRESTORE_DATABASE_ID);
  const ref = await addDoc(collection(db, 'cityApplications'), {
    ...data,
    status: 'new',
    createdAt: serverTimestamp(),
  });
  return ref.id;
};
