import React from 'react';
import { Button, Stack, styled } from '@mui/material';
import SocialIcon from './icons/SocialIcon';
import { SocialButton as SocialButtonType } from '../homeScreenMockData';

const StyledButton = styled(Button)<{ buttoncolor: string }>(({ buttoncolor }) => ({
  backgroundColor: buttoncolor,
  color: '#ffffff',
  borderRadius: '25px',
  padding: '8px 16px',
  fontSize: '14px',
  fontWeight: 500,
  letterSpacing: '0.10px',
  fontFamily: 'Roboto, sans-serif',
  textTransform: 'none',
  minWidth: '120px',
  '&:hover': {
    backgroundColor: buttoncolor,
    opacity: 0.9
  }
}));

interface SocialButtonProps {
  button: SocialButtonType;
  onClick?: (button: SocialButtonType) => void;
}

const SocialButton: React.FC<SocialButtonProps> = ({ button, onClick }) => {
  const handleClick = () => {
    onClick?.(button);
  };

  return (
    <StyledButton
      buttoncolor={button.color}
      onClick={handleClick}
      startIcon={<SocialIcon width={17} height={17} color="#ffffff" />}
    >
      {button.name}
    </StyledButton>
  );
};

export default SocialButton;