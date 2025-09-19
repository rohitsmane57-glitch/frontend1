import React from 'react';
import { Button, styled } from '@mui/material';

const StyledGetStartedButton = styled(Button)(({ theme }) => ({
  background: 'linear-gradient(135deg, #8B5CF6 0%, #7C3AED 100%)',
  borderRadius: '25px',
  padding: '12px 24px',
  fontSize: '16px',
  fontWeight: 600,
  letterSpacing: '-0.32px',
  fontFamily: 'Lato, sans-serif',
  color: '#FFFFFF',
  textTransform: 'none',
  minWidth: '120px',
  height: '48px',
  boxShadow: '0px 4px 12px rgba(139, 92, 246, 0.3)',
  '&:hover': {
    background: 'linear-gradient(135deg, #7C3AED 0%, #6D28D9 100%)',
    boxShadow: '0px 6px 16px rgba(139, 92, 246, 0.4)'
  },
  '&:active': {
    transform: 'translateY(1px)'
  }
}));

interface GetStartedButtonProps {
  onClick?: () => void;
  children: React.ReactNode;
}

const GetStartedButton: React.FC<GetStartedButtonProps> = ({ onClick, children }) => {
  return (
    <StyledGetStartedButton onClick={onClick}>
      {children}
    </StyledGetStartedButton>
  );
};

export default GetStartedButton;