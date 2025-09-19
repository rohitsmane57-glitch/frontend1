import React from 'react';
import { ThemeProvider, CssBaseline, Box } from '@mui/material';
import { CacheProvider } from '@emotion/react';
import createCache from '@emotion/cache';
import theme from './theme';
import OnboardingScreen2 from './components/OnboardingScreen2';
import { mockOnboarding2Data, mockOnboarding2Handlers } from './onboarding2MockData';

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
          <OnboardingScreen2
            title={mockOnboarding2Data.title}
            subtitle={mockOnboarding2Data.subtitle}
            currentStep={mockOnboarding2Data.currentStep}
            totalSteps={mockOnboarding2Data.totalSteps}
            onSkip={mockOnboarding2Handlers.onSkip}
            onNext={mockOnboarding2Handlers.onNext}
            onStepClick={mockOnboarding2Handlers.onStepClick}
          />
        </Box>
      </ThemeProvider>
    </CacheProvider>
  );
};

export default App;