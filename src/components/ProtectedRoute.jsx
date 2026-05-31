import { Navigate } from 'react-router-dom';
import { Box, CircularProgress } from '@mui/material';
import { useFirebaseAuth } from '../hooks/useFirebaseAuth';

export default function ProtectedRoute({ children, requireRegister = false }) {
  const { user, loading, isAuthorized, canRegisterClients } = useFirebaseAuth();

  if (loading) {
    return (
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '100vh',
          bgcolor: 'background.default',
        }}
      >
        <CircularProgress color="primary" />
      </Box>
    );
  }

  if (!user || !isAuthorized) {
    return <Navigate to="/login" replace />;
  }

  if (requireRegister && !canRegisterClients) {
    return <Navigate to="/" replace />;
  }

  return children;
}
