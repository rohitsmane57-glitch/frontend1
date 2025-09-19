import React from 'react';
import { Box, TextField, IconButton, styled } from '@mui/material';
import SearchIcon from './icons/SearchIcon';
import UserProfileIcon from './icons/UserProfileIcon';

const SearchContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: '14px',
  marginBottom: '16px'
}));

const SearchFieldContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  backgroundColor: theme.palette.grey[200],
  borderRadius: '21px',
  padding: '10px',
  gap: '10px',
  flex: 1
}));

const StyledTextField = styled(TextField)(({ theme }) => ({
  flex: 1,
  '& .MuiOutlinedInput-root': {
    border: 'none',
    '& fieldset': {
      border: 'none'
    },
    '&:hover fieldset': {
      border: 'none'
    },
    '&.Mui-focused fieldset': {
      border: 'none'
    }
  },
  '& .MuiOutlinedInput-input': {
    padding: 0,
    fontSize: '14px',
    fontWeight: 500,
    fontFamily: 'Montserrat, sans-serif',
    color: theme.palette.text.secondary,
    '&::placeholder': {
      color: theme.palette.text.secondary,
      opacity: 1
    }
  }
}));

const ProfileIconButton = styled(IconButton)(({ theme }) => ({
  backgroundColor: theme.palette.primary.main,
  borderRadius: '50%',
  padding: '8px',
  border: `2px solid ${theme.palette.background.default}`,
  '&:hover': {
    backgroundColor: theme.palette.primary.main
  }
}));

interface SearchBarProps {
  placeholder: string;
  onSearch?: (value: string) => void;
  onProfileClick?: () => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ 
  placeholder, 
  onSearch, 
  onProfileClick 
}) => {
  const [searchValue, setSearchValue] = React.useState('');

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setSearchValue(value);
    onSearch?.(value);
  };

  return (
    <SearchContainer>
      <SearchFieldContainer>
        <SearchIcon width={20} height={20} color="#C7C7C7" />
        <StyledTextField
          placeholder={placeholder}
          value={searchValue}
          onChange={handleSearchChange}
          variant="outlined"
          size="small"
        />
      </SearchFieldContainer>
      <ProfileIconButton onClick={onProfileClick}>
        <UserProfileIcon width={18} height={19} color="#FFFFFF" />
      </ProfileIconButton>
    </SearchContainer>
  );
};

export default SearchBar;