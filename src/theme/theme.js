import { createTheme } from '@mui/material/styles';

const palette = {
  primary: { main: '#4A9B8A', light: '#6BB5A6', dark: '#3A7D6E', contrastText: '#fff' },
  secondary: { main: '#C46D5E', light: '#D48A7E', dark: '#A05548', contrastText: '#fff' },
  warning: { main: '#C77966' },
  text: { primary: '#2c2c2c', secondary: '#747876' },
  divider: '#747876',
  background: { default: '#f5f5f5', paper: '#ffffff' },
};

export const theme = createTheme({
  palette,
  typography: {
    fontFamily: '"Inter", "Helvetica", "Arial", sans-serif',
    h1: { fontFamily: '"Space Grotesk", sans-serif', fontWeight: 700 },
    h2: { fontFamily: '"Space Grotesk", sans-serif', fontWeight: 600 },
    h3: { fontFamily: '"Space Grotesk", sans-serif', fontWeight: 600 },
    h4: { fontFamily: '"Space Grotesk", sans-serif', fontWeight: 600 },
    h5: { fontFamily: '"Space Grotesk", sans-serif', fontWeight: 600 },
    h6: { fontFamily: '"Space Grotesk", sans-serif', fontWeight: 600 },
    button: { textTransform: 'none', fontWeight: 600 },
  },
  shape: { borderRadius: 10 },
  components: {
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: 8, transition: 'all 0.2s ease' },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: '0 2px 12px rgba(74, 155, 138, 0.08)',
          transition: 'box-shadow 0.2s ease, transform 0.2s ease',
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: { borderRight: '1px solid rgba(116, 120, 118, 0.2)' },
      },
    },
  },
});

export const districtColors = [
  'rgba(74, 155, 138, 0.35)',
  'rgba(196, 109, 94, 0.3)',
  'rgba(199, 121, 102, 0.3)',
  'rgba(74, 155, 138, 0.25)',
  'rgba(196, 109, 94, 0.25)',
  'rgba(116, 120, 118, 0.25)',
];
