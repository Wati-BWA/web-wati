import { useMemo } from 'react';
import { useParams, Link as RouterLink, useNavigate } from 'react-router-dom';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import {
  Box,
  Typography,
  Paper,
  Grid,
  Chip,
  Button,
  CircularProgress,
  Stack,
  Divider,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useClients } from '../hooks/useClients';
import { useDevices } from '../hooks/useDevices';
import MapView from '../components/MapView';
import { geopointToLatLng } from '../utils/geo';

function formatDate(timestamp) {
  if (!timestamp) return '—';
  const date =
    timestamp.seconds != null
      ? new Date(timestamp.seconds * 1000)
      : new Date(timestamp);
  return format(date, "dd 'de' MMMM yyyy", { locale: es });
}

export default function ClientDetailPage() {
  const { clientId } = useParams();
  const navigate = useNavigate();
  const { allClients, loading } = useClients();
  const { devices } = useDevices();

  const client = useMemo(
    () => allClients.find((c) => c.id === clientId),
    [allClients, clientId]
  );

  const clientDevices = useMemo(
    () => devices.filter((d) => d.userId === clientId),
    [devices, clientId]
  );

  const location = client ? geopointToLatLng(client.location) : null;
  const mapLocation = location
    ? { lat: location[0], lng: location[1] }
    : null;

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (!client) {
    return (
      <Box>
        <Typography>Cliente no encontrado.</Typography>
        <Button component={RouterLink} to="/clients" sx={{ mt: 2 }}>
          Volver a clientes
        </Button>
      </Box>
    );
  }

  return (
    <Box>
      <Button
        startIcon={<ArrowBackIcon />}
        onClick={() => navigate('/clients')}
        sx={{ mb: 2 }}
      >
        Volver
      </Button>

      <Typography variant="h5" sx={{ mb: 3 }}>
        {client.name}
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} md={5}>
          <Paper sx={{ p: 3 }}>
            <Stack spacing={2} divider={<Divider flexItem />}>
              <Box>
                <Typography variant="caption" color="text.secondary">
                  Email
                </Typography>
                <Typography>{client.email}</Typography>
              </Box>
              <Box>
                <Typography variant="caption" color="text.secondary">
                  Teléfono
                </Typography>
                <Typography>{client.phone ?? '—'}</Typography>
              </Box>
              <Box>
                <Typography variant="caption" color="text.secondary">
                  Dirección
                </Typography>
                <Typography>{client.address ?? '—'}</Typography>
              </Box>
              <Box>
                <Typography variant="caption" color="text.secondary">
                  Fecha de registro
                </Typography>
                <Typography>{formatDate(client.createdAt)}</Typography>
              </Box>
              <Box>
                <Typography variant="caption" color="text.secondary" sx={{ mb: 1, display: 'block' }}>
                  Dispositivos
                </Typography>
                {clientDevices.length === 0 ? (
                  <Typography variant="body2">Sin dispositivos asociados</Typography>
                ) : (
                  clientDevices.map((d) => (
                    <Chip
                      key={d.id}
                      label={`${d.name} (${d.status})`}
                      sx={{ mr: 0.5, mb: 0.5 }}
                      color={d.status === 'active' ? 'primary' : 'default'}
                    />
                  ))
                )}
              </Box>
            </Stack>
          </Paper>
        </Grid>
        <Grid item xs={12} md={7}>
          {mapLocation ? (
            <MapView
              height="400px"
              showFilters={false}
              compact
              hideDevices
              selectedLocation={mapLocation}
              interactive={false}
            />
          ) : (
            <Paper sx={{ p: 4, textAlign: 'center' }}>
              <Typography color="text.secondary">Sin ubicación registrada</Typography>
            </Paper>
          )}
        </Grid>
      </Grid>
    </Box>
  );
}
