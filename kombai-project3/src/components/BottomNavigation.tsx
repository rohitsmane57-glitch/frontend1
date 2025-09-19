import React from 'react';
import { Box, IconButton, styled } from '@mui/material';
import HomeNavIcon from './icons/HomeNavIcon';
import StatsNavIcon from './icons/StatsNavIcon';
import SettingsNavIcon from './icons/SettingsNavIcon';
import NavIndicatorIcon from './icons/NavIndicatorIcon';

const NavigationContainer = styled(Box)(({ theme }) => ({
  position: 'fixed',
  bottom: 0,
  left: '50%',
  transform: 'translateX(-50%)',
  width: '390px',
  height: '65px',
  backgroundColor: 'rgba(183, 132, 183, 0.9)',
  borderRadius: '20px 20px 0 0',
  boxShadow: '0px -5px 18px rgba(0, 0, 0, 0.25)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-around',
  paddingBottom: '10px'
}));

const NavButton = styled(IconButton)({
  padding: '8px',
  '&:hover': {
    backgroundColor: 'rgba(255, 255, 255, 0.1)'
  }
});

const IndicatorContainer = styled(Box)({
  position: 'absolute',
  bottom: '8px',
  left: '36px'
});

interface BottomNavigationProps {
  activeTab?: 'home' | 'stats' | 'settings';
  onHomeClick?: () => void;
  onStatsClick?: () => void;
  onSettingsClick?: () => void;
}

const BottomNavigation: React.FC<BottomNavigationProps> = ({
  activeTab = 'home',
  onHomeClick,
  onStatsClick,
  onSettingsClick
}) => {
  return (
    <NavigationContainer>
      <NavButton onClick={onHomeClick}>
        <HomeNavIcon width={25} height={25} />
      </NavButton>
      <NavButton onClick={onStatsClick}>
        <StatsNavIcon width={25} height={25} />
      </NavButton>
      <NavButton onClick={onSettingsClick}>
        <SettingsNavIcon width={25} height={25} />
      </NavButton>
      {activeTab === 'home' && (
        <IndicatorContainer>
          <NavIndicatorIcon width={20} height={20} />
        </IndicatorContainer>
      )}
    </NavigationContainer>
  );
};

export default BottomNavigation;