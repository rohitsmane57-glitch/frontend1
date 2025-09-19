import React from 'react';
import { Card, CardMedia, styled } from '@mui/material';

const StyledCard = styled(Card)(({ theme }) => ({
  borderRadius: '30px',
  boxShadow: '0px 4px 4px rgba(88, 42, 42, 0.25)',
  margin: '0 18px',
  cursor: 'pointer',
  '&:hover': {
    transform: 'translateY(-2px)',
    boxShadow: '0px 8px 16px rgba(88, 42, 42, 0.3)'
  }
}));

const StyledCardMedia = styled(CardMedia)({
  height: '147px',
  borderRadius: '30px'
});

interface HealthcareCardProps {
  imageSrc: string;
  onClick?: () => void;
}

const HealthcareCard: React.FC<HealthcareCardProps> = ({ imageSrc, onClick }) => {
  return (
    <StyledCard onClick={onClick}>
      <StyledCardMedia
        component="img"
        image={imageSrc}
        alt="The Bright Future of Indian Healthcare"
      />
    </StyledCard>
  );
};

export default HealthcareCard;