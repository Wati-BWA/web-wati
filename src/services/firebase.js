import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getFunctions, httpsCallable } from 'firebase/functions';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

export const isDemoMode = import.meta.env.VITE_DEMO_MODE === 'true';

export const isFirebaseConfigured =
  isDemoMode ||
  Boolean(
    firebaseConfig.apiKey &&
      firebaseConfig.projectId &&
      firebaseConfig.appId
  );

let app = null;
let auth = null;
let db = null;
let functions = null;

if (isFirebaseConfigured && !isDemoMode) {
  app = initializeApp(firebaseConfig);
  auth = getAuth(app);
  db = getFirestore(app);
  functions = getFunctions(app);
}

export { app, auth, db, functions };
export const googleProvider = new GoogleAuthProvider();

export function callRegisterClient(data) {
  if (isDemoMode) {
    return Promise.resolve({
      data: { userId: `demo-${Date.now()}`, message: 'Cliente registrado (modo demo)' },
    });
  }
  if (!functions) throw new Error('Firebase Functions no está configurado');
  return httpsCallable(functions, 'registerClient')(data);
}

export function callSetAdminClaim() {
  if (isDemoMode) return Promise.resolve({ data: { role: 'admin' } });
  if (!functions) throw new Error('Firebase Functions no está configurado');
  return httpsCallable(functions, 'setAdminClaim')();
}
