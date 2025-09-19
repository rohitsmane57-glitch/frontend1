import React, { useState } from 'react';
import { Box, Typography, Stack, Divider, Link, styled } from '@mui/material';
import MobileStatusBar from './MobileStatusBar';
import FormInput from './FormInput';
import SignUpButton from './SignUpButton';
import SocialLoginButton from './SocialLoginButton';

const SignUpContainer = styled(Box)(({ theme }) => ({
  position: 'relative',
  width: '390px',
  height: '844px',
  margin: '0 auto',
  backgroundColor: 'rgba(72, 4, 182, 0.08)',
  borderRadius: '25px',
  overflow: 'hidden',
  backgroundImage: 'url(/images/signup-background.svg)',
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  backgroundRepeat: 'no-repeat'
}));

const ContentContainer = styled(Box)(({ theme }) => ({
  padding: '100px 25px 40px 25px',
  height: '100%',
  display: 'flex',
  flexDirection: 'column'
}));

const HeaderSection = styled(Box)(({ theme }) => ({
  textAlign: 'center',
  marginBottom: '60px'
}));

const FormSection = styled(Box)(({ theme }) => ({
  flex: 1,
  display: 'flex',
  flexDirection: 'column',
  gap: '20px'
}));

const SocialSection = styled(Box)(({ theme }) => ({
  marginTop: 'auto',
  paddingTop: '40px'
}));

const DividerContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: '16px',
  margin: '24px 0'
}));

const StyledDivider = styled(Divider)(({ theme }) => ({
  flex: 1,
  borderColor: '#6F6F6F'
}));

const SocialButtonsContainer = styled(Stack)(({ theme }) => ({
  justifyContent: 'center',
  marginBottom: '32px'
}));

const SignInLink = styled(Link)(({ theme }) => ({
  fontFamily: 'Lato, sans-serif',
  fontSize: '16px',
  fontWeight: 400,
  letterSpacing: '-0.32px',
  color: '#3F3F3F',
  textDecoration: 'none',
  textAlign: 'center',
  cursor: 'pointer',
  '&:hover': {
    textDecoration: 'underline'
  }
}));

const SignUpForm: React.FC = () => {
  const [formData, setFormData] = useState({
    firstName: 'Shehan',
    lastName: 'Dulmina',
    email: 'sendtocynos@gmail.com',
    password: '************'
  });

  const handleInputChange = (field: string) => (value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSignUp = () => {
    console.log('Sign up clicked', formData);
  };

  const handleSocialLogin = (provider: string) => {
    console.log(`${provider} login clicked`);
  };

  const handleSignIn = () => {
    console.log('Sign in clicked');
  };

  return (
    <SignUpContainer>
      <MobileStatusBar />
      
      <ContentContainer>
        <HeaderSection>
          <Typography variant="h4" sx={{ mb: 2 }}>
            Sign up
          </Typography>
          <Typography variant="body1">
            Create your new account
          </Typography>
        </HeaderSection>

        <FormSection>
          <Stack direction="row" spacing={2}>
            <FormInput
              label="First name"
              value={formData.firstName}
              onChange={handleInputChange('firstName')}
              fullWidth
            />
            <FormInput
              label="Last name"
              value={formData.lastName}
              onChange={handleInputChange('lastName')}
              fullWidth
            />
          </Stack>

          <FormInput
            label="Email"
            value={formData.email}
            type="email"
            onChange={handleInputChange('email')}
          />

          <FormInput
            label="Password"
            value={formData.password}
            type="password"
            onChange={handleInputChange('password')}
          />

          <Box sx={{ mt: 4 }}>
            <SignUpButton onClick={handleSignUp}>
              Sign up
            </SignUpButton>
          </Box>
        </FormSection>

        <SocialSection>
          <DividerContainer>
            <StyledDivider />
            <Typography variant="body2" sx={{ color: '#454545', whiteSpace: 'nowrap' }}>
              Or sign up with
            </Typography>
            <StyledDivider />
          </DividerContainer>

          <SocialButtonsContainer direction="row" spacing={3}>
            <SocialLoginButton 
              provider="google" 
              onClick={() => handleSocialLogin('Google')} 
            />
            <SocialLoginButton 
              provider="linkedin" 
              onClick={() => handleSocialLogin('LinkedIn')} 
            />
            <SocialLoginButton 
              provider="apple" 
              onClick={() => handleSocialLogin('Apple')} 
            />
          </SocialButtonsContainer>

          <SignInLink onClick={handleSignIn}>
            If you have an account? Sign in
          </SignInLink>
        </SocialSection>
      </ContentContainer>
    </SignUpContainer>
  );
};

export default SignUpForm;