import React from 'react';
import { Button, styled } from '@mui/material';

const StyledSignUpButton = styled(Button)(({ theme }) => ({
  background: 'linear-gradient(135deg, #8B5CF6 0%, #7C3AED 100%)',
  borderRadius: '25px',
  padding: '16px 32px',
  fontSize: '14px',
  fontWeight: 600,
  letterSpacing: '-0.28px',
  fontFamily: 'Lato, sans-serif',
  color: '#FFFFFF',
  textTransform: 'none',
  width: '100%',
  height: '56px',
  boxShadow: '0px 4px 12px rgba(139, 92, 246, 0.3)',
  '&:hover': {
    background: 'linear-gradient(135deg, #7C3AED 0%, #6D28D9 100%)',
    boxShadow: '0px 6px 16px rgba(139, 92, 246, 0.4)'
  },
  '&:active': {
    transform: 'translateY(1px)'
  }
}));

interface SignUpButtonProps {
  onClick?: () => void;
  children: React.ReactNode;
}

const SignUpButton: React.FC<SignUpButtonProps> = ({ onClick, children }) => {
  return (
    <StyledSignUpButton onClick={onClick}>
      {children}
    </StyledSignUpButton>
  );
};

export default SignUpButton;