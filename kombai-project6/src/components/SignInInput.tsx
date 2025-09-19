import React from 'react';
import { TextField, styled, Typography, Stack } from '@mui/material';

const StyledTextField = styled(TextField)(({ theme }) => ({
  '& .MuiOutlinedInput-root': {
    borderRadius: '12px',
    backgroundColor: 'transparent',
    fontFamily: 'Lato, sans-serif',
    fontSize: '16px',
    fontWeight: 400,
    letterSpacing: '-0.32px',
    color: '#767676',
    '& fieldset': {
      borderColor: '#DADCE0',
      borderWidth: '1px'
    },
    '&:hover fieldset': {
      borderColor: '#BDC1C6'
    },
    '&.Mui-focused fieldset': {
      borderColor: theme.palette.primary.main,
      borderWidth: '2px'
    }
  },
  '& .MuiOutlinedInput-input': {
    padding: '14px 16px',
    '&::placeholder': {
      color: '#767676',
      opacity: 1
    }
  }
}));

const LabelText = styled(Typography)(({ theme }) => ({
  fontFamily: 'Lato, sans-serif',
  fontSize: '16px',
  fontWeight: 400,
  letterSpacing: '-0.32px',
  color: '#454545',
  marginBottom: '8px'
}));

interface SignInInputProps {
  label: string;
  value: string;
  type?: string;
  placeholder?: string;
  onChange?: (value: string) => void;
  error?: boolean;
  helperText?: string;
  fullWidth?: boolean;
}

const SignInInput: React.FC<SignInInputProps> = ({
  label,
  value,
  type = 'text',
  placeholder,
  onChange,
  error,
  helperText,
  fullWidth = true
}) => {
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onChange?.(event.target.value);
  };

  return (
    <Stack spacing={1}>
      <LabelText>{label}</LabelText>
      <StyledTextField
        value={value}
        type={type}
        placeholder={placeholder}
        onChange={handleChange}
        fullWidth={fullWidth}
        variant="outlined"
        error={error}
        helperText={helperText}
      />
    </Stack>
  );
};

export default SignInInput;