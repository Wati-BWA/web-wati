import { Typography, Box } from '@mui/material';
import RegisterClientForm from '../components/RegisterClientForm';

export default function RegisterClientPage() {
  return (
    <Box>
      <Typography variant="h5" sx={{ mb: 1 }}>
        Registrar nuevo cliente
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        Crea la cuenta del cliente para la app móvil y asocia el dispositivo IoT instalado.
      </Typography>
      <RegisterClientForm />
    </Box>
  );
}
