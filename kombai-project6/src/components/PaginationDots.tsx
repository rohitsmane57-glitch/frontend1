import React from 'react';
import { Stack, Box, styled } from '@mui/material';

const DotContainer = styled(Stack)(({ theme }) => ({
  direction: 'row',
  spacing: 1,
  alignItems: 'center',
  justifyContent: 'center'
}));

const Dot = styled(Box)<{ active?: boolean }>(({ theme, active }) => ({
  width: active ? '12px' : '8px',
  height: active ? '12px' : '8px',
  borderRadius: '50%',
  backgroundColor: active ? '#8B5CF6' : '#D1D5DB',
  transition: 'all 0.3s ease',
  cursor: 'pointer',
  '&:hover': {
    backgroundColor: active ? '#7C3AED' : '#9CA3AF'
  }
}));

interface PaginationDotsProps {
  totalSteps: number;
  currentStep: number;
  onStepClick?: (step: number) => void;
}

const PaginationDots: React.FC<PaginationDotsProps> = ({
  totalSteps,
  currentStep,
  onStepClick
}) => {
  return (
    <DotContainer direction="row" spacing={1}>
      {Array.from({ length: totalSteps }, (_, index) => (
        <Dot
          key={index}
          active={index === currentStep}
          onClick={() => onStepClick?.(index)}
        />
      ))}
    </DotContainer>
  );
};

export default PaginationDots;