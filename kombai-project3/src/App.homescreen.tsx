import React from 'react';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { CacheProvider } from '@emotion/react';
import createCache from '@emotion/cache';
import HomeScreen from './components/HomeScreen';
import theme from './theme';
import { mockHomeProps } from './homeScreenMockData';

const createEmotionCache = () => {
  return createCache({
    key: "mui",
    prepend: true,
  });
};

const emotionCache = createEmotionCache();

const App: React.FC = () => {
  const handleProfileClick = () => {
    console.log('Profile clicked');
  };

  const handleHealthcareCardClick = () => {
    console.log('Healthcare card clicked');
  };

  const handleSocialButtonClick = (button: any) => {
    console.log('Social button clicked:', button);
  };

  const handleTeamMemberClick = (member: any) => {
    console.log('Team member clicked:', member);
  };

  const handleSeeAllClick = () => {
    console.log('See all clicked');
  };

  const handleHomeClick = () => {
    console.log('Home navigation clicked');
  };

  const handleStatsClick = () => {
    console.log('Stats navigation clicked');
  };

  const handleSettingsClick = () => {
    console.log('Settings navigation clicked');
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
          <HomeScreen
            {...mockHomeProps}
            onProfileClick={handleProfileClick}
            onHealthcareCardClick={handleHealthcareCardClick}
            onSocialButtonClick={handleSocialButtonClick}
            onTeamMemberClick={handleTeamMemberClick}
            onSeeAllClick={handleSeeAllClick}
            onHomeClick={handleHomeClick}
            onStatsClick={handleStatsClick}
            onSettingsClick={handleSettingsClick}
          />
        </div>
      </ThemeProvider>
    </CacheProvider>
  );
};

export default App;