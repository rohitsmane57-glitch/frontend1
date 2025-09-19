import React from 'react';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { CacheProvider } from '@emotion/react';
import createCache from '@emotion/cache';
import WelcomeScreen from './components/WelcomeScreen';
import theme from './theme';
import { mockWelcomeProps } from './welcomeScreenMockData';

const createEmotionCache = () => {
  return createCache({
    key: "mui",
    prepend: true,
  });
};

const emotionCache = createEmotionCache();

const App: React.FC = () => {
  const handleNextClick = () => {
    console.log('Next button clicked - navigate to next screen');
  };

  return (
    <CacheProvider value={emotionCache}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center', 
          minHeight: '100vh',
          backgroundColor: '#ffffff',
          padding: '20px'
        }}>
          <WelcomeScreen
            logoSrc={mockWelcomeProps.logoSrc}
            tagline={mockWelcomeProps.tagline}
            onNextClick={handleNextClick}
          />
        </div>
      </ThemeProvider>
    </CacheProvider>
  );
};

export default App;