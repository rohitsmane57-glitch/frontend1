import React from 'react';
import { Box, Avatar, Typography, Stack, styled } from '@mui/material';
import { TeamMember } from '../homeScreenMockData';

const MemberContainer = styled(Stack)({
  alignItems: 'center',
  cursor: 'pointer',
  '&:hover': {
    transform: 'translateY(-2px)'
  }
});

const MemberAvatar = styled(Avatar)({
  width: '46px',
  height: '46px',
  marginBottom: '8px'
});

const MemberName = styled(Typography)(({ theme }) => ({
  fontSize: '10px',
  fontWeight: 700,
  letterSpacing: '-0.20px',
  fontFamily: 'Lato, sans-serif',
  color: theme.palette.grey[600],
  textAlign: 'center',
  maxWidth: '72px'
}));

interface TeamMemberCardProps {
  member: TeamMember;
  onClick?: (member: TeamMember) => void;
}

const TeamMemberCard: React.FC<TeamMemberCardProps> = ({ member, onClick }) => {
  const handleClick = () => {
    onClick?.(member);
  };

  return (
    <MemberContainer onClick={handleClick}>
      <MemberAvatar src={member.image} alt={member.name} />
      <MemberName>{member.name}</MemberName>
    </MemberContainer>
  );
};

export default TeamMemberCard;