import React from 'react';
import { Box, Stack, styled } from '@mui/material';
import UserGreeting from './UserGreeting';
import HealthcareCard from './HealthcareCard';
import SocialButton from './SocialButton';
import TeamSection from './TeamSection';
import BottomNavigation from './BottomNavigation';
import BackgroundVectorIcon from './icons/BackgroundVectorIcon';
import { HomeScreenProps, TeamMember, SocialButton as SocialButtonType } from '../homeScreenMockData';

const MainContainer = styled(Box)(({ theme }) => ({
  width: '390px',
  height: '844px',
  backgroundColor: theme.palette.background.default,
  borderRadius: '25px',
  position: 'relative',
  overflow: 'hidden'
}));

const BackgroundVector = styled(BackgroundVectorIcon)({
  position: 'absolute',
  top: 0,
  left: 0,
  width: '390px',
  height: '254px',
  zIndex: 0
});

const ContentContainer = styled(Stack)({
  position: 'relative',
  zIndex: 1,
  height: '100%',
  paddingBottom: '80px'
});

const SocialButtonsContainer = styled(Stack)({
  flexDirection: 'row',
  gap: '20px',
  justifyContent: 'center',
  margin: '20px 0'
});

interface HomeScreenComponentProps extends HomeScreenProps {
  onProfileClick?: () => void;
  onHealthcareCardClick?: () => void;
  onSocialButtonClick?: (button: SocialButtonType) => void;
  onTeamMemberClick?: (member: TeamMember) => void;
  onSeeAllClick?: () => void;
  onHomeClick?: () => void;
  onStatsClick?: () => void;
  onSettingsClick?: () => void;
}

const HomeScreen: React.FC<HomeScreenComponentProps> = ({
  userName,
  userProfileImage,
  healthcareCardImage,
  teamMembers,
  socialButtons,
  onProfileClick,
  onHealthcareCardClick,
  onSocialButtonClick,
  onTeamMemberClick,
  onSeeAllClick,
  onHomeClick,
  onStatsClick,
  onSettingsClick
}) => {
  return (
    <MainContainer>
      <BackgroundVector />
      
      <ContentContainer>
        <UserGreeting
          userName={userName}
          userProfileImage={userProfileImage}
          onProfileClick={onProfileClick}
        />
        
        <HealthcareCard
          imageSrc={healthcareCardImage}
          onClick={onHealthcareCardClick}
        />
        
        <SocialButtonsContainer>
          {socialButtons.map((button) => (
            <SocialButton
              key={button.id}
              button={button}
              onClick={onSocialButtonClick}
            />
          ))}
        </SocialButtonsContainer>
        
        <TeamSection
          members={teamMembers}
          onMemberClick={onTeamMemberClick}
          onSeeAllClick={onSeeAllClick}
        />
      </ContentContainer>

      <BottomNavigation
        activeTab="home"
        onHomeClick={onHomeClick}
        onStatsClick={onStatsClick}
        onSettingsClick={onSettingsClick}
      />
    </MainContainer>
  );
};

export default HomeScreen;