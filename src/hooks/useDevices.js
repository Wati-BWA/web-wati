import { useState, useEffect } from 'react';
import { collection, onSnapshot } from 'firebase/firestore';
import { db, isDemoMode } from '../services/firebase';
import { demoDevices } from '../data/demoData';
import { geopointToLatLng } from '../utils/geo';

function mapDevice(docSnap) {
  const data = docSnap.data();
  const latLng = geopointToLatLng(data.location);
  return {
    id: docSnap.id,
    ...data,
    latLng,
  };
}

export function useDevices() {
  const [devices, setDevices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (isDemoMode) {
      setDevices(
        demoDevices.map((d) => ({
          ...d,
          latLng: geopointToLatLng(d.location),
        }))
      );
      setLoading(false);
      return undefined;
    }

    if (!db) {
      setLoading(false);
      return undefined;
    }

    const unsubscribe = onSnapshot(
      collection(db, 'devices'),
      (snapshot) => {
        const list = snapshot.docs
          .map(mapDevice)
          .filter((d) => d.latLng != null);
        setDevices(list);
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

  return { devices, loading, error };
}
