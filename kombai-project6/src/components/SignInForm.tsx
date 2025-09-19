import React, { useState } from 'react';
import { Box, Typography, Stack, styled } from '@mui/material';
import MobileStatusBar from './MobileStatusBar';
import SignInInput from './SignInInput';
import SignInButton from './SignInButton';
import ForgotPasswordLink from './ForgotPasswordLink';
import SocialLoginSection from './SocialLoginSection';

const MainContainer = styled(Box)(({ theme }) => ({
  width: '390px',
  height: '844px',
  backgroundColor: 'rgba(72, 4, 182, 0.08)',
  borderRadius: '25px',
  position: 'relative',
  overflow: 'hidden',
  backgroundImage: 'url(/images/signin-background.svg)',
  backgroundSize: 'cover',
  backgroundPosition: 'center'
}));

const ContentContainer = styled(Box)(({ theme }) => ({
  padding: '0 25px',
  paddingTop: '100px',
  height: '100%',
  display: 'flex',
  flexDirection: 'column'
}));

const HeaderSection = styled(Stack)(({ theme }) => ({
  alignItems: 'center',
  marginBottom: '50px'
}));

const SignInTitle = styled(Typography)(({ theme }) => ({
  fontFamily: 'Lato, sans-serif',
  fontSize: '32px',
  fontWeight: 600,
  letterSpacing: '-0.64px',
  color: '#333333',
  marginBottom: '16px'
}));

const WelcomeText = styled(Typography)(({ theme }) => ({
  fontFamily: 'Lato, sans-serif',
  fontSize: '14px',
  fontWeight: 600,
  letterSpacing: '-0.28px',
  color: '#666464',
  textAlign: 'center'
}));

const FormSection = styled(Stack)(({ theme }) => ({
  flex: 1,
  justifyContent: 'flex-start'
}));

interface SignInFormProps {
  onSignIn?: (email: string, password: string) => void;
  onForgotPassword?: () => void;
  onSocialLogin?: (provider: 'google' | 'linkedin' | 'apple') => void;
  onSignUpClick?: () => void;
}

const SignInForm: React.FC<SignInFormProps> = ({
  onSignIn,
  onForgotPassword,
  onSocialLogin,
  onSignUpClick
}) => {
  const [email, setEmail] = useState('sendtocynos@gmail.com');
  const [password, setPassword] = useState('************');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePassword = (password: string): boolean => {
    return password.length >= 6;
  };

  const handleSignIn = async () => {
    setEmailError('');
    setPasswordError('');

    let hasError = false;

    if (!validateEmail(email)) {
      setEmailError('Please enter a valid email address');
      hasError = true;
    }

    if (!validatePassword(password)) {
      setPasswordError('Password must be at least 6 characters');
      hasError = true;
    }

    if (hasError) return;

    setIsLoading(true);
    try {
      await onSignIn?.(email, password);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <MainContainer>
      <MobileStatusBar />
      
      <ContentContainer>
        <HeaderSection>
          <SignInTitle>Sign in</SignInTitle>
          <WelcomeText>Hi ! Welcome back, you have been missed.</WelcomeText>
        </HeaderSection>

        <FormSection spacing={3}>
          <SignInInput
            label="Email"
            value={email}
            type="email"
            onChange={setEmail}
            error={!!emailError}
            helperText={emailError}
          />

          <Stack spacing={2}>
            <SignInInput
              label="Password"
              value={password}
              type="password"
              onChange={setPassword}
              error={!!passwordError}
              helperText={passwordError}
            />
            <ForgotPasswordLink onClick={onForgotPassword} />
          </Stack>

          <Box sx={{ mt: 3, mb: 4 }}>
            <SignInButton 
              onClick={handleSignIn}
              loading={isLoading}
            >
              Sign in
            </SignInButton>
          </Box>
        </FormSection>
      </ContentContainer>

      <Box sx={{ position: 'absolute', bottom: 0, left: 0, right: 0 }}>
        <SocialLoginSection 
          onSocialLogin={onSocialLogin}
          onSignUpClick={onSignUpClick}
        />
      </Box>
    </MainContainer>
  );
};

export default SignInForm;