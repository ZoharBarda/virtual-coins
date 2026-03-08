import styled from 'styled-components';
import { useEffect, useState, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setCoins, setLoading, setError, toggleSelectedCoin } from '../store/cryptoSlice';
import type { RootState } from '../store/store';
import { useCoinsAPI } from '../hooks/useAPIs';
import CoinCard from '../components/CoinCard';
import SelectCoinModal from '../components/SelectCoinModal';
import { PageWrapper, Container, GridContainer, ErrorMessage } from '../styles/styles';

const ParallaxHero = styled.div`
  background: linear-gradient(135deg, #0a2540 0%, #1a3a52 50%, #0d4670 100%);
  background-image: 
    url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 600"><defs><pattern id="coins" patternUnits="userSpaceOnUse" width="200" height="200"><circle cx="80" cy="60" r="45" fill="%23c9a227" opacity="0.6"/><circle cx="80" cy="60" r="42" fill="none" stroke="%23d4af37" stroke-width="2"/><text x="80" y="70" font-size="30" text-anchor="middle" fill="%23333" font-weight="bold">₿</text><circle cx="140" cy="150" r="35" fill="%23f7931a" opacity="0.5"/><circle cx="140" cy="150" r="32" fill="none" stroke="%23ffb819" stroke-width="1.5"/><circle cx="30" cy="140" r="30" fill="%238c7d20" opacity="0.4"/><circle cx="30" cy="140" r="27" fill="none" stroke="%23b8960f" stroke-width="1.5"/></pattern></defs><rect width="1200" height="600" fill="%230a2540"/><rect width="1200" height="600" fill="url(%23coins)" opacity="0.7"/><circle cx="150" cy="100" r="55" fill="%23d4af37" opacity="0.3"/><circle cx="1050" cy="400" r="65" fill="%23f7931a" opacity="0.25"/></svg>');
  background-size: 400px 400px;
  background-attachment: fixed;
  padding: 100px 20px;
  text-align: center;
  position: relative;
  overflow: hidden;
  margin-bottom: 40px;
  margin-top: 80px;
  min-height: 500px;
  display: flex;
  align-items: center;
  justify-content: center;

  /* Dark overlay for better text contrast */
  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: radial-gradient(ellipse at center, rgba(0, 0, 0, 0.3) 0%, rgba(0, 0, 0, 0.6) 100%);
    z-index: 0;
  }

  @media (max-width: 768px) {
    min-height: 400px;
    padding: 60px 20px;
    background-attachment: scroll;
  }
`;

const HeroContent = styled.div`
  position: relative;
  z-index: 2;
  text-align: center;
`;

const MainTitle = styled.h1`
  font-size: 64px;
  margin: 0;
  font-weight: bold;
  text-shadow: 0 4px 15px rgba(0, 0, 0, 0.5), 0 0 20px rgba(255, 215, 0, 0.3);
  color: white;
  animation: fadeInDown 0.8s ease-out;
  letter-spacing: 3px;

  @keyframes fadeInDown {
    from {
      opacity: 0;
      transform: translateY(-30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @media (max-width: 768px) {
    font-size: 40px;
    letter-spacing: 1px;
  }
`;

const Subtitle = styled.p`
  font-size: 20px;
  margin: 10px 0 0 0;
  opacity: 0.9;
  animation: fadeInUp 0.8s ease-out 0.2s both;

  @keyframes fadeInUp {
    from {
      opacity: 0;
      transform: translateY(30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @media (max-width: 768px) {
    font-size: 16px;
  }
`;

const SectionTitle = styled.h2`
  color: #667eea;
  margin-bottom: 30px;
  font-size: 32px;
  text-align: center;
`;

const LoadingSpinner = styled.div`
  text-align: center;
  padding: 40px 20px;

  &::after {
    content: '';
    display: inline-block;
    width: 40px;
    height: 40px;
    border: 4px solid rgba(102, 126, 234, 0.2);
    border-top-color: #667eea;
    border-radius: 50%;
    animation: spin 1s linear infinite;
  }

  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }
`;

const HomePage = () => {
  const dispatch = useDispatch();
  const coins = useSelector((state: RootState) => state.crypto.coins);
  const selectedCoins = useSelector((state: RootState) => state.crypto.selectedCoins);
  const searchQuery = useSelector((state: RootState) => state.crypto.searchQuery);
  const loading = useSelector((state: RootState) => state.crypto.loading);
  const error = useSelector((state: RootState) => state.crypto.error);
  
  const [showModal, setShowModal] = useState(false);
  const [pendingCoinId, setPendingCoinId] = useState<string>('');
  const parallaxRef = useRef<HTMLDivElement>(null);

  const { fetchTopCoins } = useCoinsAPI();

  useEffect(() => {
    if (coins.length === 0) {
      dispatch(setLoading(true));
      fetchTopCoins()
        .then(data => {
          dispatch(setCoins(data));
        })
        .catch(err => {
          dispatch(setError('Failed to fetch coins. Please try again.'));
          console.error(err);
        });
    }
  }, []);

  // Filter coins based on search query
  const trimmedQuery = searchQuery.trim().toLowerCase();
  const filteredCoins = trimmedQuery
    ? coins.filter(coin =>
        coin.name.toLowerCase().includes(trimmedQuery) ||
        coin.symbol.toLowerCase().includes(trimmedQuery)
      )
    : coins;

  const handleToggleCoin = (coinId: string) => {
    if (!selectedCoins.includes(coinId) && selectedCoins.length >= 5) {
      // Show modal to remove one
      setPendingCoinId(coinId);
      setShowModal(true);
    } else {
      // Direct toggle
      dispatch(toggleSelectedCoin(coinId));
    }
  };

  return (
    <PageWrapper>
      <ParallaxHero ref={parallaxRef}>
        <HeroContent>
          <MainTitle>💰 Cryptonite</MainTitle>
          <Subtitle>Real-time cryptocurrency insights and AI-powered recommendations</Subtitle>
        </HeroContent>
      </ParallaxHero>

      <Container>
        <SectionTitle>Top 100 Cryptocurrencies</SectionTitle>

        {error && <ErrorMessage>{error}</ErrorMessage>}

        {loading && <LoadingSpinner />}

        {!loading && filteredCoins.length > 0 && (
          <GridContainer>
            {filteredCoins.map(coin => (
              <CoinCard
                key={coin.id}
                coin={coin}
                isSelected={selectedCoins.includes(coin.id)}
                onToggleAttempt={() => handleToggleCoin(coin.id)}
                maxSelected={selectedCoins.length >= 5}
              />
            ))}
          </GridContainer>
        )}

        {!loading && filteredCoins.length === 0 && coins.length > 0 && (
          <p style={{ textAlign: 'center', opacity: 0.7 }}>No coins found matching "{searchQuery}"</p>
        )}
      </Container>

      <SelectCoinModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        pendingCoinId={pendingCoinId}
      />
    </PageWrapper>
  );
};

export default HomePage;
