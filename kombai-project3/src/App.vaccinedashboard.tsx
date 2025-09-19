import React from 'react';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { CacheProvider } from '@emotion/react';
import createCache from '@emotion/cache';
import VaccineDashboard from './components/VaccineDashboard';
import theme from './theme';
import { mockRootProps } from './vaccineDashboardMockData';

const createEmotionCache = () => {
  return createCache({
    key: "mui",
    prepend: true,
  });
};

const emotionCache = createEmotionCache();

const App: React.FC = () => {
  const handleHospitalClick = (hospital: any) => {
    console.log('Hospital clicked:', hospital);
  };

  const handleDoctorClick = (doctor: any) => {
    console.log('Doctor clicked:', doctor);
  };

  const handleDoctorChatClick = (doctor: any) => {
    console.log('Chat with doctor:', doctor);
  };

  const handleVaccineRegisterClick = () => {
    console.log('Vaccine register clicked');
  };

  const handleProfileClick = () => {
    console.log('Profile clicked');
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
          <VaccineDashboard
            {...mockRootProps}
            onHospitalClick={handleHospitalClick}
            onDoctorClick={handleDoctorClick}
            onDoctorChatClick={handleDoctorChatClick}
            onVaccineRegisterClick={handleVaccineRegisterClick}
            onProfileClick={handleProfileClick}
          />
        </div>
      </ThemeProvider>
    </CacheProvider>
  );
};

export default App;