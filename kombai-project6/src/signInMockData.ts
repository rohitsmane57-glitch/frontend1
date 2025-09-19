// Mock data for SignIn component - mostly static content

// No dynamic data required - form uses controlled state
// All text content is static and defined in the components

export const mockSignInData = {
  // Default form values for demo purposes
  defaultEmail: 'sendtocynos@gmail.com',
  defaultPassword: '************',
  
  // Static text content
  title: 'Sign in',
  welcomeMessage: 'Hi ! Welcome back, you have been missed.',
  emailLabel: 'Email',
  passwordLabel: 'Password',
  forgotPasswordText: 'Forgot Password?',
  signInButtonText: 'Sign in',
  orSignInWithText: 'Or sign in with',
  signUpText: "Don't have an account? Sign up",
  
  // Status bar content
  statusBar: {
    time: '9:41'
  }
};

// Handler functions for demo purposes
export const mockHandlers = {
  onSignIn: (email: string, password: string) => {
    console.log('Sign in attempted with:', { email, password });
    // Simulate API call
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log('Sign in successful');
        resolve(true);
      }, 1500);
    });
  },
  
  onForgotPassword: () => {
    console.log('Forgot password clicked');
    // Navigate to forgot password screen
  },
  
  onSocialLogin: (provider: 'google' | 'linkedin' | 'apple') => {
    console.log(`Social login with ${provider}`);
    // Handle social authentication
  },
  
  onSignUpClick: () => {
    console.log('Sign up clicked');
    // Navigate to sign up screen
  }
};