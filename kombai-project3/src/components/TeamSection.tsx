import React from 'react';
import { Box, Typography, Stack, styled } from '@mui/material';
import TeamMemberCard from './TeamMemberCard';
import { TeamMember } from '../homeScreenMockData';

const SectionContainer = styled(Box)({
  padding: '0 20px',
  marginTop: '40px'
});

const SectionHeader = styled(Stack)({
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: '20px'
});

const SectionTitle = styled(Typography)(({ theme }) => ({
  fontSize: '21px',
  fontWeight: 600,
  letterSpacing: '-0.42px',
  fontFamily: 'Lato, sans-serif',
  color: theme.palette.text.primary
}));

const SeeAllButton = styled(Typography)(({ theme }) => ({
  fontSize: '11px',
  fontWeight: 600,
  letterSpacing: '-0.22px',
  fontFamily: 'Lato, sans-serif',
  color: theme.palette.text.secondary,
  cursor: 'pointer',
  '&:hover': {
    textDecoration: 'underline'
  }
}));

const MembersGrid = styled(Stack)({
  flexDirection: 'row',
  gap: '20px',
  justifyContent: 'space-between'
});

interface TeamSectionProps {
  members: TeamMember[];
  onMemberClick?: (member: TeamMember) => void;
  onSeeAllClick?: () => void;
}

const TeamSection: React.FC<TeamSectionProps> = ({ 
  members, 
  onMemberClick, 
  onSeeAllClick 
}) => {
  return (
    <SectionContainer>
      <SectionHeader>
        <SectionTitle>About us</SectionTitle>
        <SeeAllButton onClick={onSeeAllClick}>See all</SeeAllButton>
      </SectionHeader>
      <MembersGrid>
        {members.map((member) => (
          <TeamMemberCard
            key={member.id}
            member={member}
            onClick={onMemberClick}
          />
        ))}
      </MembersGrid>
    </SectionContainer>
  );
};

export default TeamSection;