import { useState, useEffect, useMemo } from 'react';
import { collection, onSnapshot, query, where } from 'firebase/firestore';
import { db, isDemoMode } from '../services/firebase';
import { demoClients } from '../data/demoData';

function mapClient(docSnap) {
  return { id: docSnap.id, ...docSnap.data() };
}

export function useClients(searchTerm = '') {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (isDemoMode) {
      setClients(demoClients);
      setLoading(false);
      return undefined;
    }

    if (!db) {
      setLoading(false);
      return undefined;
    }

    const q = query(collection(db, 'users'), where('role', '==', 'client'));

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        setClients(snapshot.docs.map(mapClient));
        setLoading(false);
        setError(null);
      },
      (err) => {
        setError(err.message);
        setLoading(false);
      }
    );

    return unsubscribe;
  }, []);

  const filtered = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    if (!term) return clients;
    return clients.filter(
      (c) =>
        c.name?.toLowerCase().includes(term) ||
        c.email?.toLowerCase().includes(term) ||
        c.phone?.includes(term)
    );
  }, [clients, searchTerm]);

  return { clients: filtered, allClients: clients, loading, error };
}
