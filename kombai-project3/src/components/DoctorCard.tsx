import React from 'react';
import { Card, Box, Typography, Stack, styled } from '@mui/material';
import StarRating from './StarRating';
import ChatIcon from './icons/ChatIcon';
import { Doctor } from '../vaccineDashboardMockData';

const StyledCard = styled(Card)(({ theme }) => ({
  backgroundColor: theme.palette.grey[300],
  borderRadius: '8px',
  boxShadow: '0px 3.39px 3.39px rgba(0, 0, 0, 0.11)',
  padding: '8px',
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  cursor: 'pointer',
  '&:hover': {
    transform: 'translateY(-1px)',
    boxShadow: '0px 6px 12px rgba(0, 0, 0, 0.15)'
  }
}));

const DoctorImage = styled('img')({
  width: '95px',
  height: '47px',
  borderRadius: '8px',
  objectFit: 'cover'
});

const ContentContainer = styled(Stack)(({ theme }) => ({
  flex: 1,
  gap: '5px'
}));

const DoctorName = styled(Typography)(({ theme }) => ({
  fontFamily: 'Montserrat, sans-serif',
  fontSize: '12px',
  fontWeight: 800,
  color: theme.palette.text.primary,
  lineHeight: 1.2
}));

const Specialty = styled(Typography)(({ theme }) => ({
  fontFamily: 'Montserrat, sans-serif',
  fontSize: '8px',
  fontWeight: 400,
  color: theme.palette.text.primary,
  lineHeight: 1.2
}));

const ChatButton = styled(Box)({
  cursor: 'pointer',
  '&:hover': {
    transform: 'scale(1.1)'
  }
});

interface DoctorCardProps {
  doctor: Doctor;
  onClick?: (doctor: Doctor) => void;
  onChatClick?: (doctor: Doctor) => void;
}

const DoctorCard: React.FC<DoctorCardProps> = ({ 
  doctor, 
  onClick, 
  onChatClick 
}) => {
  const handleClick = () => {
    onClick?.(doctor);
  };

  const handleChatClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onChatClick?.(doctor);
  };

  return (
    <StyledCard onClick={handleClick}>
      <DoctorImage src={doctor.image} alt={doctor.name} />
      <ContentContainer>
        <DoctorName>{doctor.name}</DoctorName>
        <Specialty>{doctor.specialty}</Specialty>
        <StarRating rating={doctor.rating} />
      </ContentContainer>
      <ChatButton onClick={handleChatClick}>
        <ChatIcon width={24} height={24} color="#FFA502" />
      </ChatButton>
    </StyledCard>
  );
};

export default DoctorCard;