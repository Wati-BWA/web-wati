import { useState, useEffect, useCallback } from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut as firebaseSignOut,
} from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db, googleProvider, isDemoMode, isFirebaseConfigured } from '../services/firebase';
import { demoUser } from '../data/demoData';

const ALLOWED_ROLES = ['admin', 'technician'];

async function resolveUserRole(user) {
  if (!user) return null;

  const tokenResult = await user.getIdTokenResult(true);
  const claimRole = tokenResult.claims?.role;
  if (claimRole && ALLOWED_ROLES.includes(claimRole)) {
    return claimRole;
  }

  if (db) {
    const adminDoc = await getDoc(doc(db, 'admins', user.uid));
    if (adminDoc.exists()) {
      const data = adminDoc.data();
      if (ALLOWED_ROLES.includes(data.role)) return data.role;
    }
  }

  return null;
}

export function useFirebaseAuth() {
  const [user, setUser] = useState(isDemoMode ? demoUser : null);
  const [role, setRole] = useState(isDemoMode ? demoUser.role : null);
  const [loading, setLoading] = useState(!isDemoMode);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (isDemoMode) {
      setUser(demoUser);
      setRole(demoUser.role);
      setLoading(false);
      return undefined;
    }

    if (!isFirebaseConfigured || !auth) {
      setLoading(false);
      return undefined;
    }

    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setLoading(true);
      setError(null);
      try {
        if (!firebaseUser) {
          setUser(null);
          setRole(null);
        } else {
          const userRole = await resolveUserRole(firebaseUser);
          setUser({
            uid: firebaseUser.uid,
            email: firebaseUser.email,
            displayName: firebaseUser.displayName,
            photoURL: firebaseUser.photoURL,
          });
          setRole(userRole);
        }
      } catch (err) {
        setError(err.message);
        setUser(null);
        setRole(null);
      } finally {
        setLoading(false);
      }
    });

    return unsubscribe;
  }, []);

  const signInWithGoogle = useCallback(async () => {
    if (isDemoMode) {
      setUser(demoUser);
      setRole(demoUser.role);
      return;
    }
    if (!auth) throw new Error('Firebase no está configurado');
    setError(null);
    const result = await signInWithPopup(auth, googleProvider);
    const userRole = await resolveUserRole(result.user);
    if (!userRole) {
      await firebaseSignOut(auth);
      throw new Error('No tienes permisos de administrador o técnico en este panel.');
    }
  }, []);

  const signOut = useCallback(async () => {
    if (isDemoMode) {
      setUser(null);
      setRole(null);
      return;
    }
    if (auth) await firebaseSignOut(auth);
    setUser(null);
    setRole(null);
  }, []);

  const isAuthorized = Boolean(user && role && ALLOWED_ROLES.includes(role));
  const canRegisterClients = role === 'admin' || role === 'technician';

  return {
    user,
    role,
    loading,
    error,
    isAuthorized,
    canRegisterClients,
    signInWithGoogle,
    signOut,
    isFirebaseConfigured,
    isDemoMode,
  };
}
