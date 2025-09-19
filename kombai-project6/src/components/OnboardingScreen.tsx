import React from 'react';
import { Box, styled } from '@mui/material';
import MobileStatusBar from './MobileStatusBar';
import OnboardingContent from './OnboardingContent';
import OnboardingNavigation from './OnboardingNavigation';

const MainContainer = styled(Box)(({ theme }) => ({
  width: '390px',
  height: '844px',
  backgroundColor: 'rgba(72, 4, 182, 0.08)',
  borderRadius: '25px',
  position: 'relative',
  overflow: 'hidden',
  backgroundImage: 'url(/images/onboarding-background.svg)',
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  display: 'flex',
  flexDirection: 'column'
}));

const IllustrationContainer = styled(Box)(({ theme }) => ({
  flex: 1,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '20px',
  paddingTop: '80px'
}));

const HealthIllustration = styled('img')(({ theme }) => ({
  maxWidth: '385px',
  maxHeight: '216px',
  width: '100%',
  height: 'auto',
  objectFit: 'contain'
}));

const ContentSection = styled(Box)(({ theme }) => ({
  position: 'relative'
}));

interface OnboardingScreenProps {
  title?: string;
  subtitle?: string;
  currentStep?: number;
  totalSteps?: number;
  onStepClick?: (step: number) => void;
  onGetStarted?: () => void;
}

const OnboardingScreen: React.FC<OnboardingScreenProps> = ({
  title = "Real-Time Health Alerts",
  subtitle = "Updates that save lives",
  currentStep = 2,
  totalSteps = 3,
  onStepClick,
  onGetStarted
}) => {
  return (
    <MainContainer>
      <MobileStatusBar />
      
      <IllustrationContainer>
        <HealthIllustration
          src="/images/health-wellness-illustration.png"
          alt="Health and wellness with wearable IoT devices"
        />
      </IllustrationContainer>

      <ContentSection>
        <OnboardingContent title={title} subtitle={subtitle}>
          <OnboardingNavigation
            totalSteps={totalSteps}
            currentStep={currentStep}
            onStepClick={onStepClick}
            onGetStarted={onGetStarted}
          />
        </OnboardingContent>
      </ContentSection>
    </MainContainer>
  );
};

export default OnboardingScreen;