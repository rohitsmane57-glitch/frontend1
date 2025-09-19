import React from 'react';
import { IconButton, styled } from '@mui/material';
import GMobiledataOutlinedIcon from '@mui/icons-material/GMobiledataOutlined';
import Person4OutlinedIcon from '@mui/icons-material/Person4Outlined';
import MediationOutlinedIcon from '@mui/icons-material/MediationOutlined';

const SocialIconButton = styled(IconButton)(({ theme }) => ({
  width: '56px',
  height: '56px',
  borderRadius: '50%',
  backgroundColor: '#FFFFFF',
  border: '1px solid #E8EAED',
  boxShadow: '0px 2px 8px rgba(0, 0, 0, 0.1)',
  '&:hover': {
    backgroundColor: '#F8F9FA',
    boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.15)'
  }
}));

interface SocialLoginButtonProps {
  provider: 'google' | 'linkedin' | 'apple';
  onClick?: () => void;
}

const SocialLoginButton: React.FC<SocialLoginButtonProps> = ({ provider, onClick }) => {
  const getIcon = () => {
    switch (provider) {
      case 'google':
        return <GMobiledataOutlinedIcon sx={{ fontSize: 24, color: '#4285F4' }} />;
      case 'linkedin':
        return <Person4OutlinedIcon sx={{ fontSize: 24, color: '#0077B5' }} />;
      case 'apple':
        return <MediationOutlinedIcon sx={{ fontSize: 24, color: '#000000' }} />;
      default:
        return null;
    }
  };

  return (
    <SocialIconButton onClick={onClick}>
      {getIcon()}
    </SocialIconButton>
  );
};

export default SocialLoginButton;