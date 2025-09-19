import React from 'react';
import { Link, styled } from '@mui/material';

const StyledForgotPasswordLink = styled(Link)(({ theme }) => ({
  fontFamily: 'Lato, sans-serif',
  fontSize: '14px',
  fontWeight: 400,
  letterSpacing: '-0.28px',
  color: '#7A5EB0',
  textDecoration: 'underline',
  cursor: 'pointer',
  alignSelf: 'flex-end',
  '&:hover': {
    color: '#6D28D9',
    textDecoration: 'underline'
  }
}));

interface ForgotPasswordLinkProps {
  onClick?: () => void;
}

const ForgotPasswordLink: React.FC<ForgotPasswordLinkProps> = ({ onClick }) => {
  return (
    <StyledForgotPasswordLink onClick={onClick}>
      Forgot Password?
    </StyledForgotPasswordLink>
  );
};

export default ForgotPasswordLink;