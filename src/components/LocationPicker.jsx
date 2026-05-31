import { useState } from 'react';
import {
  Box,
  Button,
  Stack,
  Typography,
  Alert,
} from '@mui/material';
import MyLocationIcon from '@mui/icons-material/MyLocation';
import MapView from './MapView';

export default function LocationPicker({ value, onChange }) {
  const [geoError, setGeoError] = useState(null);

  const handleGeolocation = () => {
    setGeoError(null);
    if (!navigator.geolocation) {
      setGeoError('Tu navegador no soporta geolocalización.');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        onChange({ lat: pos.coords.latitude, lng: pos.coords.longitude });
      },
      () => {
        setGeoError('No se pudo obtener la ubicación. Selecciona un punto en el mapa.');
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  return (
    <Stack spacing={2}>
      <Stack direction="row" spacing={2} alignItems="center" flexWrap="wrap">
        <Button
          variant="outlined"
          color="secondary"
          startIcon={<MyLocationIcon />}
          onClick={handleGeolocation}
        >
          Obtener ubicación actual
        </Button>
        {value && (
          <Typography variant="body2" color="text.secondary">
            {value.lat.toFixed(5)}, {value.lng.toFixed(5)}
          </Typography>
        )}
      </Stack>
      {geoError && <Alert severity="warning">{geoError}</Alert>}
      <Typography variant="caption" color="text.secondary">
        O haz clic en el mapa para fijar las coordenadas del domicilio.
      </Typography>
      <Box sx={{ height: 320, borderRadius: 2, overflow: 'hidden', border: '1px solid', borderColor: 'divider' }}>
        <MapView
          height="320px"
          showFilters={false}
          compact
          selectedLocation={value}
          onLocationSelect={onChange}
        />
      </Box>
    </Stack>
  );
}
