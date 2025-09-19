import React from 'react';
import { ThemeProvider, CssBaseline, Box } from '@mui/material';
import { CacheProvider } from '@emotion/react';
import createCache from '@emotion/cache';
import theme from './theme';
import SignInForm from './components/SignInForm';
import { mockHandlers } from './signInMockData';

const createEmotionCache = () => {
  return createCache({
    key: "mui",
    prepend: true,
  });
};

const emotionCache = createEmotionCache();

const App: React.FC = () => {
  return (
    <CacheProvider value={emotionCache}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Box
          sx={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#f5f5f5',
            padding: 2
          }}
        >
          <SignInForm
            onSignIn={mockHandlers.onSignIn}
            onForgotPassword={mockHandlers.onForgotPassword}
            onSocialLogin={mockHandlers.onSocialLogin}
            onSignUpClick={mockHandlers.onSignUpClick}
          />
        </Box>
      </ThemeProvider>
    </CacheProvider>
  );
};

export default App;