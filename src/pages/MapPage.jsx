import { Typography, Box } from '@mui/material';
import MapView from '../components/MapView';

export default function MapPage() {
  return (
    <Box>
      <Typography variant="h5" sx={{ mb: 2 }}>
        Mapa de Santa Cruz
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
        Distritos segmentados y dispositivos IoT instalados. Haz clic en un distrito para filtrar.
      </Typography>
      <MapView height="calc(100vh - 200px)" />
    </Box>
  );
}
