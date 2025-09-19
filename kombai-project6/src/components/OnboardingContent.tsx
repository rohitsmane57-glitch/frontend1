import React from 'react';
import { Box, Typography, Stack, styled } from '@mui/material';

const ContentContainer = styled(Box)(({ theme }) => ({
  backgroundImage: 'url(/images/onboarding-bottom-bg.svg)',
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  backgroundColor: 'rgba(72, 4, 182, 0.08)',
  padding: '40px 33px 60px',
  borderRadius: '0 0 25px 25px',
  textAlign: 'center'
}));

const MainTitle = styled(Typography)(({ theme }) => ({
  fontFamily: 'Lato, sans-serif',
  fontSize: '32px',
  fontWeight: 600,
  letterSpacing: '-0.64px',
  color: '#694C9F',
  marginBottom: '24px',
  lineHeight: 1.2
}));

const SubTitle = styled(Typography)(({ theme }) => ({
  fontFamily: 'Lato, sans-serif',
  fontSize: '19px',
  fontWeight: 400,
  letterSpacing: '-0.38px',
  color: 'rgba(62, 59, 59, 0.80)',
  marginBottom: '40px',
  lineHeight: 1.3
}));

interface OnboardingContentProps {
  title: string;
  subtitle: string;
  children?: React.ReactNode;
}

const OnboardingContent: React.FC<OnboardingContentProps> = ({
  title,
  subtitle,
  children
}) => {
  return (
    <ContentContainer>
      <Stack spacing={3} alignItems="center">
        <MainTitle>{title}</MainTitle>
        <SubTitle>{subtitle}</SubTitle>
        {children}
      </Stack>
    </ContentContainer>
  );
};

export default OnboardingContent;