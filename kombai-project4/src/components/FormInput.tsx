import React from 'react';
import { TextField, styled } from '@mui/material';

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
  '& .MuiInputLabel-root': {
    fontFamily: 'Lato, sans-serif',
    fontSize: '16px',
    fontWeight: 400,
    letterSpacing: '-0.32px',
    color: '#454545',
    '&.Mui-focused': {
      color: theme.palette.primary.main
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

interface FormInputProps {
  label: string;
  value: string;
  type?: string;
  placeholder?: string;
  onChange?: (value: string) => void;
  fullWidth?: boolean;
}

const FormInput: React.FC<FormInputProps> = ({
  label,
  value,
  type = 'text',
  placeholder,
  onChange,
  fullWidth = true
}) => {
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onChange?.(event.target.value);
  };

  return (
    <StyledTextField
      label={label}
      value={value}
      type={type}
      placeholder={placeholder}
      onChange={handleChange}
      fullWidth={fullWidth}
      variant="outlined"
    />
  );
};

export default FormInput;