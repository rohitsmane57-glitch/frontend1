import React from 'react';
import { Stack, Box } from '@mui/material';
import PaginationDots from './PaginationDots';
import GetStartedButton from './GetStartedButton';

interface OnboardingNavigationProps {
  totalSteps: number;
  currentStep: number;
  onStepClick?: (step: number) => void;
  onGetStarted?: () => void;
  showGetStarted?: boolean;
}

const OnboardingNavigation: React.FC<OnboardingNavigationProps> = ({
  totalSteps,
  currentStep,
  onStepClick,
  onGetStarted,
  showGetStarted = true
}) => {
  return (
    <Stack 
      direction="row" 
      justifyContent="space-between" 
      alignItems="center"
      sx={{ width: '100%', px: 4 }}
    >
      <Box sx={{ flex: 1 }}>
        <PaginationDots
          totalSteps={totalSteps}
          currentStep={currentStep}
          onStepClick={onStepClick}
        />
      </Box>
      
      {showGetStarted && (
        <GetStartedButton onClick={onGetStarted}>
          Get Started
        </GetStartedButton>
      )}
    </Stack>
  );
};

export default OnboardingNavigation;