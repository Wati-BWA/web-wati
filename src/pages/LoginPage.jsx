import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Alert,
  CircularProgress,
} from '@mui/material';
import GoogleIcon from '@mui/icons-material/Google';
import WaterDropIcon from '@mui/icons-material/WaterDrop';
import { useFirebaseAuth } from '../hooks/useFirebaseAuth';

export default function LoginPage() {
  const { signInWithGoogle, loading, isAuthorized, error, isFirebaseConfigured, isDemoMode } =
    useFirebaseAuth();
  const [signInError, setSignInError] = useState(null);
  const [signingIn, setSigningIn] = useState(false);

  if (!loading && isAuthorized) {
    return <Navigate to="/" replace />;
  }

  const handleSignIn = async () => {
    setSignInError(null);
    setSigningIn(true);
    try {
      await signInWithGoogle();
    } catch (err) {
      setSignInError(err.message);
    } finally {
      setSigningIn(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        bgcolor: 'background.default',
        p: 2,
      }}
    >
      <Card sx={{ maxWidth: 420, width: '100%' }}>
        <CardContent sx={{ p: 4, textAlign: 'center' }}>
          <WaterDropIcon sx={{ fontSize: 56, color: 'primary.main', mb: 2 }} />
          <Typography variant="h4" gutterBottom>
            Wati Admin Panel
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Panel administrativo para dueños y técnicos del servicio IoT Wati.
          </Typography>

          {!isFirebaseConfigured && !isDemoMode && (
            <Alert severity="warning" sx={{ mb: 2, textAlign: 'left' }}>
              Configura las variables de entorno de Firebase en un archivo <code>.env</code>, o
              activa <code>VITE_DEMO_MODE=true</code> para probar con datos de ejemplo.
            </Alert>
          )}

          {isDemoMode && (
            <Alert severity="info" sx={{ mb: 2, textAlign: 'left' }}>
              Modo demo activo: datos simulados sin conexión a Firebase.
            </Alert>
          )}

          {(signInError || error) && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {signInError || error}
            </Alert>
          )}

          {loading ? (
            <CircularProgress />
          ) : (
            <Button
              variant="contained"
              color="primary"
              size="large"
              fullWidth
              startIcon={signingIn ? <CircularProgress size={20} color="inherit" /> : <GoogleIcon />}
              onClick={handleSignIn}
              disabled={signingIn || (!isFirebaseConfigured && !isDemoMode)}
            >
              {isDemoMode ? 'Entrar al panel demo' : 'Iniciar sesión con Google'}
            </Button>
          )}
        </CardContent>
      </Card>
    </Box>
  );
}
