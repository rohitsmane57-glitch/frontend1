import React from 'react';
import { Card, Typography, Stack, styled } from '@mui/material';

const StyledCard = styled(Card)<{ cardtype: 'cases' | 'recovered' | 'deaths' }>(({ theme, cardtype }) => ({
  borderRadius: '8px',
  padding: '8px 12px',
  minWidth: '89px',
  backgroundColor: cardtype === 'cases' 
    ? '#FFA502' 
    : cardtype === 'recovered' 
    ? '#1DD1A1' 
    : '#FFA502',
  boxShadow: 'none'
}));

const LabelText = styled(Typography)(({ theme }) => ({
  fontFamily: 'Montserrat, sans-serif',
  fontSize: '12px',
  fontWeight: 400,
  color: theme.palette.text.primary,
  lineHeight: 1.2
}));

const ValueText = styled(Typography)(({ theme }) => ({
  fontFamily: 'Montserrat, sans-serif',
  fontSize: '18px',
  fontWeight: 800,
  color: theme.palette.background.default,
  lineHeight: 1.2
}));

interface StatisticsCardProps {
  label: string;
  value: string;
  type: 'cases' | 'recovered' | 'deaths';
}

const StatisticsCard: React.FC<StatisticsCardProps> = ({ label, value, type }) => {
  return (
    <StyledCard cardtype={type}>
      <Stack spacing={0.5}>
        <LabelText>{label}</LabelText>
        <ValueText>{value}</ValueText>
      </Stack>
    </StyledCard>
  );
};

export default StatisticsCard;