import styled from 'styled-components';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import type { Coin, CoinDetails } from '../types';
import { Card, Button, Toggle } from '../styles/styles';
import { useCoinsAPI } from '../hooks/useAPIs';
import { toggleSelectedCoin } from '../store/cryptoSlice';

const CoinCardContainer = styled(Card)`
  display: flex;
  flex-direction: column;
  gap: 15px;
`;

const CoinHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const CoinInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;

const CoinImage = styled.img`
  width: 40px;
  height: 40px;
  border-radius: 50%;
`;

const CoinNameSymbol = styled.div`
  display: flex;
  flex-direction: column;
  gap: 3px;
`;

const CoinName = styled.p`
  margin: 0;
  font-weight: 600;
  font-size: 16px;
`;

const CoinSymbol = styled.p`
  margin: 0;
  font-size: 12px;
  color: rgba(255, 255, 255, 0.6);
  text-transform: uppercase;
`;

const PriceDisplay = styled.div`
  text-align: right;
`;

const Price = styled.p`
  margin: 0;
  font-size: 18px;
  font-weight: bold;
  color: #34d399;
`;

const PriceChange = styled.p<{ $positive: boolean }>`
  margin: 0;
  font-size: 12px;
  color: ${props => props.$positive ? '#34d399' : '#ff3b30'};
`;

const ActionButtons = styled.div`
  display: flex;
  gap: 10px;
  justify-content: space-between;
`;

const SmallButton = styled(Button)`
  padding: 8px 15px;
  font-size: 12px;
  flex: 1;
`;

const ExpandSection = styled.div`
  padding: 15px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 5px;
  margin-top: 10px;
  max-height: 300px;
  overflow-y: auto;
`;

const PricesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
  margin: 10px 0;
`;

const PriceBox = styled.div`
  background: rgba(102, 126, 234, 0.1);
  padding: 10px;
  border-radius: 5px;
  text-align: center;

  .currency {
    font-size: 10px;
    color: rgba(255, 255, 255, 0.6);
    margin-bottom: 5px;
  }

  .amount {
    font-size: 16px;
    font-weight: bold;
    color: #34d399;
  }
`;

const ToggleWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;

const ToggleLabel = styled.span`
  font-size: 12px;
  color: rgba(255, 255, 255, 0.7);
`;

interface CoinCardProps {
  coin: Coin;
  isSelected: boolean;
  onToggleAttempt: () => void;
  maxSelected: boolean;
}

const CoinCard: React.FC<CoinCardProps> = ({ coin, isSelected, onToggleAttempt, maxSelected }) => {
  const dispatch = useDispatch();
  const [showDetails, setShowDetails] = useState(false);
  const [details, setDetails] = useState<CoinDetails | null>(null);
  const [loading, setLoading] = useState(false);
  const { fetchCoinDetails } = useCoinsAPI();

  const handleMoreInfo = async () => {
    if (showDetails) {
      setShowDetails(false);
      return;
    }

    if (!details) {
      setLoading(true);
      try {
        const coinDetails = await fetchCoinDetails(coin.id);
        setDetails(coinDetails);
      } catch (error) {
        console.error('Error fetching details:', error);
      } finally {
        setLoading(false);
      }
    }
    setShowDetails(true);
  };

  const handleToggle = () => {
    if (maxSelected && !isSelected) {
      // Trigger parent's attempt handler to show modal
      onToggleAttempt();
    } else {
      // Direct toggle
      dispatch(toggleSelectedCoin(coin.id));
    }
  };

  const priceChange24h = coin.price_change_percentage_24h || 0;
  const isPositive = priceChange24h >= 0;

  return (
    <CoinCardContainer>
      <CoinHeader>
        <CoinInfo>
          <CoinImage src={coin.image} alt={coin.name} />
          <CoinNameSymbol>
            <CoinName>{coin.name}</CoinName>
            <CoinSymbol>{coin.symbol}</CoinSymbol>
          </CoinNameSymbol>
        </CoinInfo>
        <PriceDisplay>
          <Price>${coin.current_price?.toFixed(2) || 'N/A'}</Price>
          <PriceChange $positive={isPositive}>
            {isPositive ? '↑' : '↓'} {Math.abs(priceChange24h).toFixed(2)}%
          </PriceChange>
        </PriceDisplay>
      </CoinHeader>

      <ActionButtons>
        <SmallButton onClick={handleMoreInfo}>
          {showDetails ? 'Hide Details' : 'More Info'}
        </SmallButton>
        <ToggleWrapper>
          <Toggle
            type="checkbox"
            checked={isSelected}
            onChange={handleToggle}
            style={{ cursor: 'pointer' }}
            title={maxSelected && !isSelected ? 'Max coins selected' : 'Select coin'}
          />
          <ToggleLabel>{isSelected ? 'Selected' : 'Select'}</ToggleLabel>
        </ToggleWrapper>
      </ActionButtons>

      {showDetails && (
        <ExpandSection>
          {loading ? (
            <p>Loading details...</p>
          ) : details ? (
            <>
              <h4 style={{ marginTop: 0 }}>Prices</h4>
              <PricesGrid>
                <PriceBox>
                  <div className="currency">USD</div>
                  <div className="amount">${details.market_data?.current_price?.usd?.toFixed(2) || 'N/A'}</div>
                </PriceBox>
                <PriceBox>
                  <div className="currency">EUR</div>
                  <div className="amount">€{details.market_data?.current_price?.eur?.toFixed(2) || 'N/A'}</div>
                </PriceBox>
                <PriceBox>
                  <div className="currency">ILS</div>
                  <div className="amount">₪{details.market_data?.current_price?.ils?.toFixed(2) || 'N/A'}</div>
                </PriceBox>
              </PricesGrid>

              {details.description?.en && (
                <>
                  <h4>Description</h4>
                  <p style={{ fontSize: '12px', color: 'rgba(255, 255, 255, 0.7)', margin: 0 }}>
                    {details.description.en.substring(0, 200)}...
                  </p>
                </>
              )}
            </>
          ) : null}
        </ExpandSection>
      )}
    </CoinCardContainer>
  );
};

export default CoinCard;
