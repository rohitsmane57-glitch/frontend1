import React from 'react';
import { Box, Typography, Stack, IconButton, styled } from '@mui/material';
import GoogleIcon from './icons/GoogleIcon';
import LinkedInIcon from './icons/LinkedInIcon';
import AppleIcon from './icons/AppleIcon';

const SectionContainer = styled(Box)(({ theme }) => ({
  backgroundImage: 'url(/images/signin-social-section-bg.svg)',
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  backgroundColor: 'rgba(72, 4, 182, 0.08)',
  padding: '40px 25px',
  borderRadius: '0 0 25px 25px'
}));

const DividerContainer = styled(Stack)(({ theme }) => ({
  alignItems: 'center',
  marginBottom: '32px'
}));

const DividerLine = styled(Box)(({ theme }) => ({
  height: '1px',
  backgroundColor: '#6F6F6F',
  flex: 1
}));

const OrText = styled(Typography)(({ theme }) => ({
  fontFamily: 'Lato, sans-serif',
  fontSize: '15px',
  fontWeight: 400,
  letterSpacing: '-0.30px',
  color: '#454545',
  margin: '0 16px'
}));

const SocialIconButton = styled(IconButton)(({ theme }) => ({
  width: '43px',
  height: '43px',
  borderRadius: '50%',
  backgroundColor: '#FFFFFF',
  border: '1px solid #E8EAED',
  boxShadow: '0px 2px 8px rgba(0, 0, 0, 0.1)',
  '&:hover': {
    backgroundColor: '#F8F9FA',
    boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.15)'
  }
}));

const SignUpText = styled(Typography)(({ theme }) => ({
  fontFamily: 'Lato, sans-serif',
  fontSize: '16px',
  fontWeight: 400,
  letterSpacing: '-0.32px',
  color: '#3F3F3F',
  textAlign: 'center',
  marginTop: '32px',
  cursor: 'pointer',
  '&:hover': {
    textDecoration: 'underline'
  }
}));

interface SocialLoginSectionProps {
  onSocialLogin?: (provider: 'google' | 'linkedin' | 'apple') => void;
  onSignUpClick?: () => void;
}

const SocialLoginSection: React.FC<SocialLoginSectionProps> = ({
  onSocialLogin,
  onSignUpClick
}) => {
  return (
    <SectionContainer>
      <DividerContainer direction="row">
        <DividerLine />
        <OrText>Or sign in with</OrText>
        <DividerLine />
      </DividerContainer>
      
      <Stack direction="row" spacing={3} justifyContent="center" sx={{ mb: 4 }}>
        <SocialIconButton onClick={() => onSocialLogin?.('google')}>
          <GoogleIcon width={24} height={24} />
        </SocialIconButton>
        <SocialIconButton onClick={() => onSocialLogin?.('linkedin')}>
          <LinkedInIcon width={24} height={24} />
        </SocialIconButton>
        <SocialIconButton onClick={() => onSocialLogin?.('apple')}>
          <AppleIcon width={24} height={24} />
        </SocialIconButton>
      </Stack>
      
      <SignUpText onClick={onSignUpClick}>
        Don't have an account? Sign up
      </SignUpText>
    </SectionContainer>
  );
};

export default SocialLoginSection;