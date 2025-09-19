import React from 'react';
import { Box, styled } from '@mui/material';
import StarIcon from '@mui/icons-material/Star';

const StarContainer = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  gap: '1px'
});

const StyledStar = styled(StarIcon)<{ filled: boolean }>(({ filled }) => ({
  fontSize: '10px',
  color: filled ? '#FFA502' : '#E0E0E0'
}));

interface StarRatingProps {
  rating: number;
  maxRating?: number;
}

const StarRating: React.FC<StarRatingProps> = ({ rating, maxRating = 5 }) => {
  return (
    <StarContainer>
      {Array.from({ length: maxRating }, (_, index) => (
        <StyledStar
          key={index}
          filled={index < rating}
        />
      ))}
    </StarContainer>
  );
};

export default StarRating;