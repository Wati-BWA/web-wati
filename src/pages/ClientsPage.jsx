import { Typography, Box } from '@mui/material';
import ClientList from '../components/ClientList';

export default function ClientsPage() {
  return (
    <Box>
      <Typography variant="h5" sx={{ mb: 1 }}>
        Clientes registrados
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        Lista de clientes con acceso a la app móvil Wati.
      </Typography>
      <ClientList />
    </Box>
  );
}
