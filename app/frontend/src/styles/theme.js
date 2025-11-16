import { createTheme } from '@mui/material/styles';

// A custom theme for our application
const theme = createTheme({
  palette: {
    primary: {
      main: '#673ab7', // A deep purple
    },
    secondary: {
      main: '#f50057', // A vibrant pink
    },
    background: {
      default: '#f4f6f8', // A light grey background
    },
  },
  typography: {
    fontFamily: 'Roboto, Arial, sans-serif',
    h1: {
      fontWeight: 700,
    },
    h2: {
      fontWeight: 700,
    },
    h3: {
      fontWeight: 600,
    },
  },
});

export default theme;