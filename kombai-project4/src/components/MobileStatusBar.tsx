import React from 'react';
import { Box, Typography, Stack, styled } from '@mui/material';
import MobileSignalIcon from './icons/MobileSignalIcon';
import WifiIcon from './icons/WifiIcon';
import BatteryIcon from './icons/BatteryIcon';

const StatusBarContainer = styled(Box)(({ theme }) => ({
  position: 'absolute',
  top: 0,
  left: 0,
  right: 0,
  height: '44px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: '0 19px',
  zIndex: 10,
  backgroundColor: 'transparent'
}));

const TimeText = styled(Typography)(({ theme }) => ({
  fontFamily: 'ABeeZee, sans-serif',
  fontSize: '15px',
  fontWeight: 400,
  letterSpacing: '-0.30px',
  color: '#FFFFFF'
}));

const MobileStatusBar: React.FC = () => {
  return (
    <StatusBarContainer>
      <TimeText>9:41</TimeText>
      <Stack direction="row" spacing={1} alignItems="center">
        <MobileSignalIcon width={18} height={11} color="#333333" />
        <WifiIcon width={16} height={11} color="#333333" />
        <BatteryIcon width={26} height={12} color="#333333" />
      </Stack>
    </StatusBarContainer>
  );
};

export default MobileStatusBar;