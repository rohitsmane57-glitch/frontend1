import React from 'react';
import { Button, styled } from '@mui/material';

const StyledNextButton = styled(Button)(({ theme }) => ({
  backgroundColor: theme.palette.primary.main,
  color: theme.palette.primary.contrastText,
  fontSize: '18px',
  fontWeight: 700,
  letterSpacing: '1.80px',
  fontFamily: 'Montserrat, sans-serif',
  borderRadius: '25px',
  padding: '16px 32px',
  width: '300px',
  height: '54px',
  textTransform: 'uppercase',
  boxShadow: '0px 4px 12px rgba(29, 209, 161, 0.3)',
  '&:hover': {
    backgroundColor: '#19b894',
    boxShadow: '0px 6px 16px rgba(29, 209, 161, 0.4)'
  },
  '&:active': {
    backgroundColor: '#16a085'
  },
  '&:disabled': {
    backgroundColor: '#cccccc',
    color: '#666666'
  }
}));

interface NextButtonProps {
  onClick: () => void;
  disabled?: boolean;
  children: React.ReactNode;
}

const NextButton: React.FC<NextButtonProps> = ({ 
  onClick, 
  disabled = false, 
  children 
}) => {
  return (
    <StyledNextButton
      onClick={onClick}
      disabled={disabled}
      variant="contained"
    >
      {children}
    </StyledNextButton>
  );
};

export default NextButton;