import React from 'react';
import { Card, Box, Typography, Stack, styled } from '@mui/material';
import StarRating from './StarRating';
import { Hospital } from '../vaccineDashboardMockData';

const StyledCard = styled(Card)(({ theme }) => ({
  backgroundColor: theme.palette.grey[200],
  borderRadius: '8px',
  boxShadow: '0px 3.39px 3.39px rgba(0, 0, 0, 0.11)',
  padding: '2px',
  width: '89px',
  cursor: 'pointer',
  '&:hover': {
    transform: 'translateY(-2px)',
    boxShadow: '0px 6px 12px rgba(0, 0, 0, 0.15)'
  }
}));

const HospitalImage = styled('img')({
  width: '85px',
  height: '48px',
  borderRadius: '8px',
  objectFit: 'cover'
});

const ContentContainer = styled(Stack)(({ theme }) => ({
  padding: '7px',
  gap: '2px',
  alignItems: 'center'
}));

const HospitalName = styled(Typography)(({ theme }) => ({
  fontFamily: 'Montserrat, sans-serif',
  fontSize: '6px',
  fontWeight: 800,
  color: theme.palette.text.primary,
  textAlign: 'center',
  lineHeight: 1.2
}));

interface HospitalCardProps {
  hospital: Hospital;
  onClick?: (hospital: Hospital) => void;
}

const HospitalCard: React.FC<HospitalCardProps> = ({ hospital, onClick }) => {
  const handleClick = () => {
    onClick?.(hospital);
  };

  return (
    <StyledCard onClick={handleClick}>
      <HospitalImage src={hospital.image} alt={hospital.name} />
      <ContentContainer>
        <HospitalName>{hospital.name}</HospitalName>
        <StarRating rating={hospital.rating} />
      </ContentContainer>
    </StyledCard>
  );
};

export default HospitalCard;