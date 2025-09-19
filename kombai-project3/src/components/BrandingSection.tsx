import React from 'react';
import { Box, Typography, styled } from '@mui/material';
import VirusIcon1 from './icons/VirusIcon1';
import VirusIcon2 from './icons/VirusIcon2';

const BrandingContainer = styled(Box)({
  position: 'relative',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  marginTop: '305px',
  marginBottom: '40px'
});

const VirusIcon1Positioned = styled(VirusIcon1)({
  position: 'absolute',
  top: '-40px',
  left: '50%',
  transform: 'translateX(-50%)',
  width: '32px',
  height: '32px'
});

const VirusIcon2Positioned = styled(VirusIcon2)({
  position: 'absolute',
  bottom: '20px',
  left: '64px',
  width: '22px',
  height: '22px'
});

const BrandingImage = styled('img')({
  width: '190px',
  height: '113px',
  marginBottom: '16px'
});

const TaglineText = styled(Typography)(({ theme }) => ({
  fontFamily: 'Montserrat, sans-serif',
  fontSize: '16px',
  fontWeight: 400,
  color: theme.palette.text.primary,
  textAlign: 'center'
}));

interface BrandingSectionProps {
  logoSrc: string;
  tagline: string;
}

const BrandingSection: React.FC<BrandingSectionProps> = ({ logoSrc, tagline }) => {
  return (
    <BrandingContainer>
      <VirusIcon1Positioned />
      <BrandingImage src={logoSrc} alt="Ayo Vaksin" />
      <TaglineText>{tagline}</TaglineText>
      <VirusIcon2Positioned />
    </BrandingContainer>
  );
};

export default BrandingSection;