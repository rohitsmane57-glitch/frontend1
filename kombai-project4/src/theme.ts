import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#8B5CF6', // Purple for buttons
      contrastText: '#FFFFFF'
    },
    secondary: {
      main: '#25D366', // WhatsApp green
      contrastText: '#FFFFFF'
    },
    background: {
      default: 'rgba(72, 4, 182, 0.08)', // Light purple background
      paper: '#FFFFFF'
    },
    text: {
      primary: '#222222', // Dark text for headings
      secondary: '#666464', // Medium gray for descriptions
      disabled: '#767676' // Light gray for placeholder text
    },
    grey: {
      50: '#F8F9FA',
      100: '#F1F3F4',
      200: '#E8EAED',
      300: '#DADCE0',
      400: '#BDC1C6',
      500: '#9AA0A6',
      600: '#454545', // Dark gray for labels
      700: '#3F3F3F', // Dark gray for links
      800: '#333333',
      900: '#202124'
    },
    divider: '#6F6F6F'
  },
  typography: {
    fontFamily: 'Lato, ABeeZee, Roboto, sans-serif',
    h4: {
      fontSize: '32px',
      fontWeight: 600,
      letterSpacing: '-0.64px',
      fontFamily: 'Lato, sans-serif',
      color: '#222222'
    },
    h5: {
      fontSize: '21px',
      fontWeight: 600,
      letterSpacing: '-0.42px',
      fontFamily: 'Lato, sans-serif'
    },
    h6: {
      fontSize: '16px',
      fontWeight: 400,
      letterSpacing: '-0.32px',
      fontFamily: 'Lato, sans-serif',
      color: '#454545'
    },
    body1: {
      fontSize: '14px',
      fontWeight: 600,
      letterSpacing: '-0.28px',
      fontFamily: 'Lato, sans-serif',
      color: '#666464'
    },
    body2: {
      fontSize: '15px',
      fontWeight: 400,
      letterSpacing: '-0.30px',
      fontFamily: 'Lato, sans-serif',
      color: '#454545'
    },
    caption: {
      fontSize: '15px',
      fontWeight: 400,
      letterSpacing: '-0.30px',
      fontFamily: 'ABeeZee, sans-serif',
      color: '#FFFFFF'
    }
  },
  shape: {
    borderRadius: 25
  },
  shadows: [
    'none',
    '0px 4px 4px rgba(88, 42, 42, 0.25)',
    '0px -5px 18px rgba(0, 0, 0, 0.25)',
    ...Array(21).fill('none')
  ]
});

export default theme;