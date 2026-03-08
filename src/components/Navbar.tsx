import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { setSearchQuery } from '../store/cryptoSlice';
import type { RootState } from '../store/store';
import { Input } from '../styles/styles';

const NavbarContainer = styled.nav`
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
  border-bottom: 1px solid rgba(102, 126, 234, 0.3);
  padding: 20px 0;
  position: fixed;
  top: 0;
  width: 100%;
  z-index: 100;
  backdrop-filter: blur(10px);
`;

const NavContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 30px;
  flex-wrap: wrap;
`;

const Logo = styled(Link)`
  font-size: 28px;
  font-weight: bold;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: fit-content;

  &:hover {
    transform: scale(1.05);
  }
`;

const NavLinks = styled.div`
  display: flex;
  gap: 20px;
  align-items: center;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 10px;
    width: 100%;
  }
`;

const StyledLink = styled(Link)`
  color: white;
  text-decoration: none;
  font-weight: 500;
  transition: color 0.3s;
  position: relative;

  &:hover {
    color: #667eea;

    &::after {
      width: 100%;
    }
  }

  &::after {
    content: '';
    position: absolute;
    bottom: -5px;
    left: 0;
    width: 0;
    height: 2px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    transition: width 0.3s;
  }
`;

const SearchBox = styled(Input)`
  flex: 1;
  min-width: 200px;
  max-width: 300px;

  @media (max-width: 768px) {
    max-width: 100%;
  }
`;

const Navbar = () => {
  const dispatch = useDispatch();
  const searchQuery = useSelector((state: RootState) => state.crypto.searchQuery);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    dispatch(setSearchQuery(e.target.value));
  };

  const handleClearSearch = () => {
    dispatch(setSearchQuery(''));
  };

  return (
    <NavbarContainer>
      <NavContent>
        <Logo to="/">💰 Cryptonite</Logo>
        <NavLinks>
          <StyledLink to="/">Home</StyledLink>
          <StyledLink to="/live-reports">Live Reports</StyledLink>
          <StyledLink to="/ai">AI Advisor</StyledLink>
          <StyledLink to="/about">About</StyledLink>
        </NavLinks>
        <SearchBox
          type="text"
          placeholder="Search coins (name or symbol)..."
          value={searchQuery}
          onChange={handleSearchChange}
          onKeyDown={(e) => {
            if (e.key === 'Escape') {
              handleClearSearch();
            }
          }}
        />
        {searchQuery && (
          <div
            onClick={handleClearSearch}
            style={{
              cursor: 'pointer',
              color: '#667eea',
              fontWeight: 'bold',
              marginLeft: '-25px',
              zIndex: 10,
            }}
            title="Clear search (or press Esc)"
          >
            ✕
          </div>
        )}
      </NavContent>
    </NavbarContainer>
  );
};

export default Navbar;
