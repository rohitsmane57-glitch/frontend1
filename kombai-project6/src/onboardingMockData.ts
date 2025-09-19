// Mock data for Onboarding Screen

export const mockOnboardingData = {
  // Screen content
  title: 'Real-Time Health Alerts',
  subtitle: 'Updates that save lives',
  
  // Navigation
  currentStep: 2, // Third screen (0-indexed)
  totalSteps: 3,
  
  // Status bar content
  statusBar: {
    time: '9:41'
  },
  
  // Button text
  getStartedText: 'Get Started'
};

// Handler functions for demo purposes
export const mockOnboardingHandlers = {
  onStepClick: (step: number) => {
    console.log(`Navigation to step ${step + 1}`);
    // Handle step navigation
  },
  
  onGetStarted: () => {
    console.log('Get Started clicked');
    // Navigate to main app or next onboarding flow
  }
};