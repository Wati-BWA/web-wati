import { useState } from 'react';
import {
  Box,
  Button,
  TextField,
  Stack,
  Stepper,
  Step,
  StepLabel,
  Paper,
  Alert,
  CircularProgress,
  IconButton,
  InputAdornment,
  Typography,
} from '@mui/material';
import RefreshIcon from '@mui/icons-material/Refresh';
import { callRegisterClient } from '../services/firebase';
import { useFirebaseAuth } from '../hooks/useFirebaseAuth';
import LocationPicker from './LocationPicker';

const steps = ['Datos personales', 'Ubicación', 'Dispositivo IoT'];

function generatePassword() {
  const chars = 'abcdefghijkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789!@#';
  let pwd = '';
  for (let i = 0; i < 12; i++) {
    pwd += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return pwd;
}

const initialForm = {
  name: '',
  email: '',
  password: generatePassword(),
  phone: '',
  address: '',
  location: null,
  deviceId: '',
  deviceName: '',
  deviceConfig: '',
};

export default function RegisterClientForm() {
  const { user } = useFirebaseAuth();
  const [activeStep, setActiveStep] = useState(0);
  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(null);
  const [error, setError] = useState(null);

  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const validateStep = () => {
    if (activeStep === 0) {
      return form.name && form.email && form.password && form.phone && form.address;
    }
    if (activeStep === 1) {
      return form.location != null;
    }
    if (activeStep === 2) {
      return form.deviceId && form.deviceName;
    }
    return false;
  };

  const handleNext = () => {
    if (!validateStep()) {
      setError('Completa todos los campos requeridos.');
      return;
    }
    setError(null);
    setActiveStep((s) => s + 1);
  };

  const handleBack = () => {
    setError(null);
    setActiveStep((s) => s - 1);
  };

  const handleSubmit = async () => {
    if (!validateStep()) {
      setError('Completa todos los campos requeridos.');
      return;
    }
    setSubmitting(true);
    setError(null);
    setSuccess(null);

    try {
      const payload = {
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
        phone: form.phone.trim(),
        address: form.address.trim(),
        location: form.location,
        deviceId: form.deviceId.trim(),
        deviceName: form.deviceName.trim(),
        deviceConfig: form.deviceConfig ? { notes: form.deviceConfig } : {},
        technicianId: user?.uid,
      };

      const result = await callRegisterClient(payload);
      setSuccess(
        `Cliente registrado correctamente. ID de usuario: ${result.data?.userId ?? '—'}`
      );
      setForm({ ...initialForm, password: generatePassword() });
      setActiveStep(0);
    } catch (err) {
      setError(err.message ?? 'Error al registrar el cliente.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Paper sx={{ p: { xs: 2, md: 4 }, maxWidth: 720, mx: 'auto' }}>
      <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>

      {success && (
        <Alert severity="success" sx={{ mb: 2 }} onClose={() => setSuccess(null)}>
          {success}
        </Alert>
      )}
      {error && (
        <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError(null)}>
          {error}
        </Alert>
      )}

      {activeStep === 0 && (
        <Stack spacing={2}>
          <TextField label="Nombre completo" required fullWidth value={form.name} onChange={update('name')} />
          <TextField
            label="Email (app móvil)"
            type="email"
            required
            fullWidth
            value={form.email}
            onChange={update('email')}
          />
          <TextField
            label="Contraseña"
            required
            fullWidth
            value={form.password}
            onChange={update('password')}
            helperText="Se entregará al cliente para ingresar a la app móvil"
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={() => setForm((f) => ({ ...f, password: generatePassword() }))} edge="end">
                    <RefreshIcon />
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />
          <TextField label="Teléfono" required fullWidth value={form.phone} onChange={update('phone')} />
          <TextField label="Dirección" required fullWidth multiline rows={2} value={form.address} onChange={update('address')} />
        </Stack>
      )}

      {activeStep === 1 && (
        <LocationPicker
          value={form.location}
          onChange={(location) => setForm((f) => ({ ...f, location }))}
        />
      )}

      {activeStep === 2 && (
        <Stack spacing={2}>
          <Typography variant="body2" color="text.secondary">
            Asocia el dispositivo IoT instalado en el domicilio del cliente.
          </Typography>
          <TextField
            label="ID del dispositivo (IMEI, MAC o código)"
            required
            fullWidth
            value={form.deviceId}
            onChange={update('deviceId')}
          />
          <TextField
            label="Nombre descriptivo"
            required
            fullWidth
            placeholder="Ej. Sensor sala principal"
            value={form.deviceName}
            onChange={update('deviceName')}
          />
          <TextField
            label="Configuración adicional (opcional)"
            fullWidth
            multiline
            rows={2}
            placeholder="SSID, notas de instalación, etc."
            value={form.deviceConfig}
            onChange={update('deviceConfig')}
          />
        </Stack>
      )}

      <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4 }}>
        <Button disabled={activeStep === 0 || submitting} onClick={handleBack}>
          Atrás
        </Button>
        {activeStep < steps.length - 1 ? (
          <Button variant="contained" color="primary" onClick={handleNext}>
            Siguiente
          </Button>
        ) : (
          <Button
            variant="contained"
            color="primary"
            onClick={handleSubmit}
            disabled={submitting}
            startIcon={submitting ? <CircularProgress size={18} color="inherit" /> : null}
          >
            {submitting ? 'Registrando…' : 'Registrar cliente'}
          </Button>
        )}
      </Box>
    </Paper>
  );
}
