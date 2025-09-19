import React from 'react';
import { Box, styled } from '@mui/material';
import StatusBarIcon from './icons/StatusBarIcon';

const StatusBarContainer = styled(Box)({
  position: 'absolute',
  top: 0,
  left: 0,
  width: '375px',
  height: '44px',
  zIndex: 10
});

const StatusBar: React.FC = () => {
  return (
    <StatusBarContainer>
      <StatusBarIcon width={375} height={44} />
    </StatusBarContainer>
  );
};

export default StatusBar;