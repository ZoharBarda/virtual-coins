import styled from 'styled-components';
import { useState } from 'react';
import { useSelector } from 'react-redux';
import type { RootState } from '../store/store';
import { useAIAPI, useCoinsAPI } from '../hooks/useAPIs';
import type { AIRecommendation } from '../types';
import { PageWrapper, Container, Button, Card, ErrorMessage } from '../styles/styles';

const NoCoinsMessage = styled.div`
  text-align: center;
  padding: 60px 20px;
  color: rgba(255, 255, 255, 0.6);

  h2 {
    color: #667eea;
    margin-bottom: 10px;
  }
`;

const CoinRecommendationCard = styled(Card)`
  margin-bottom: 20px;
`;

const CoinHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 15px;
`;

const CoinImage = styled.img`
  width: 50px;
  height: 50px;
  border-radius: 50%;
`;

const CoinInfo = styled.div`
  flex: 1;

  h3 {
    margin: 0;
    color: #667eea;
  }

  p {
    margin: 5px 0 0 0;
    color: rgba(255, 255, 255, 0.6);
    font-size: 14px;
  }
`;

const RecommendationButton = styled(Button)`
  width: 100%;
  margin-bottom: 15px;

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const RecommendationContent = styled.div`
  background: rgba(255, 255, 255, 0.05);
  border-radius: 5px;
  padding: 15px;
  margin-top: 15px;
`;

const DataGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 15px;
  margin-bottom: 15px;
`;

const DataItem = styled.div`
  background: rgba(102, 126, 234, 0.1);
  padding: 10px;
  border-radius: 5px;
  text-align: center;

  .label {
    font-size: 12px;
    color: rgba(255, 255, 255, 0.6);
    margin-bottom: 5px;
  }

  .value {
    font-size: 16px;
    font-weight: bold;
    color: #34d399;
  }
`;

const RecommendationText = styled.p`
  color: rgba(255, 255, 255, 0.8);
  line-height: 1.6;
  margin: 0;
`;

const LoadingSpinner = styled.div`
  display: inline-block;
  width: 20px;
  height: 20px;
  border: 2px solid rgba(255, 255, 255, 0.2);
  border-top-color: #667eea;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;

  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }
`;

const AIRecommendationPage = () => {
  const selectedCoins = useSelector((state: RootState) => state.crypto.selectedCoins);
  const coins = useSelector((state: RootState) => state.crypto.coins);
  const [recommendations, setRecommendations] = useState<{ [coinId: string]: string }>({});
  const [loading, setLoading] = useState<{ [coinId: string]: boolean }>({});
  const [error, setError] = useState<string | null>(null);

  const { getAIRecommendation } = useAIAPI();
  const { fetchCoinDetails } = useCoinsAPI();

  const selectedCoinDetails = coins.filter(c => selectedCoins.includes(c.id));

  const handleGetRecommendation = async (coinId: string) => {
    setLoading(prev => ({ ...prev, [coinId]: true }));
    setError(null);

    try {
      const coinDetails = await fetchCoinDetails(coinId);

      const aiData: AIRecommendation = {
        name: coinDetails.name,
        current_price_usd: coinDetails.market_data?.current_price?.usd || 0,
        market_cap_usd: coinDetails.market_data?.market_cap?.usd || null,
        volume_24h_usd: coinDetails.market_data?.total_volume?.usd || null,
        price_change_percentage_30d_in_currency: coinDetails.market_data?.price_change_percentage_30d_in_currency?.usd || null,
        price_change_percentage_60d_in_currency: coinDetails.market_data?.price_change_percentage_60d_in_currency?.usd || null,
        price_change_percentage_200d_in_currency: coinDetails.market_data?.price_change_percentage_200d_in_currency?.usd || null,
      };

      const recommendation = await getAIRecommendation(aiData);
      setRecommendations(prev => ({
        ...prev,
        [coinId]: recommendation,
      }));
    } catch (err) {
      console.error('Error getting recommendation:', err);
      setError('Failed to get AI recommendation. Make sure VITE_OPENAI_API_KEY is set correctly.');
    } finally {
      setLoading(prev => ({ ...prev, [coinId]: false }));
    }
  };

  if (selectedCoins.length === 0) {
    return (
      <PageWrapper>
        <NoCoinsMessage>
          <h2>🤖 No Coins Selected</h2>
          <p>Please go to Home page and select up to 5 coins for AI recommendations.</p>
        </NoCoinsMessage>
      </PageWrapper>
    );
  }

  return (
    <PageWrapper>
      <Container>
        <h1 style={{ textAlign: 'center', marginTop: 40 }}>🤖 AI Advisor</h1>
        <p style={{ textAlign: 'center', color: 'rgba(255, 255, 255, 0.7)' }}>
          Get AI-powered investment recommendations based on current market data
        </p>

        {error && <ErrorMessage>{error}</ErrorMessage>}

        {selectedCoinDetails.map(coin => (
          <CoinRecommendationCard key={coin.id}>
            <CoinHeader>
              <CoinImage src={coin.image} alt={coin.name} />
              <CoinInfo>
                <h3>{coin.name}</h3>
                <p>{coin.symbol.toUpperCase()}</p>
              </CoinInfo>
            </CoinHeader>

            <RecommendationButton
              onClick={() => handleGetRecommendation(coin.id)}
              disabled={loading[coin.id] || false}
            >
              {loading[coin.id] ? (
                <>
                  <LoadingSpinner /> Analyzing...
                </>
              ) : recommendations[coin.id] ? (
                '💡 Update Recommendation'
              ) : (
                '💡 Get Recommendation'
              )}
            </RecommendationButton>

            {recommendations[coin.id] && (
              <RecommendationContent>
                <DataGrid>
                  <DataItem>
                    <div className="label">Current Price</div>
                    <div className="value">${coin.current_price?.toFixed(2) || 'N/A'}</div>
                  </DataItem>
                  <DataItem>
                    <div className="label">Market Cap</div>
                    <div className="value">
                      {coin.market_cap ? `$${(coin.market_cap / 1e9).toFixed(2)}B` : 'N/A'}
                    </div>
                  </DataItem>
                  <DataItem>
                    <div className="label">24h Change</div>
                    <div
                      className="value"
                      style={{
                        color: (coin.price_change_percentage_24h || 0) >= 0 ? '#34d399' : '#ff3b30',
                      }}
                    >
                      {coin.price_change_percentage_24h?.toFixed(2) || 'N/A'}%
                    </div>
                  </DataItem>
                </DataGrid>

                <div style={{ marginTop: '15px', borderTop: '1px solid rgba(255, 255, 255, 0.1)', paddingTop: '15px' }}>
                  <h4 style={{ margin: '0 0 10px 0', color: '#34d399' }}>📊 Analysis</h4>
                  <RecommendationText>{recommendations[coin.id]}</RecommendationText>
                </div>
              </RecommendationContent>
            )}
          </CoinRecommendationCard>
        ))}
      </Container>
    </PageWrapper>
  );
};

export default AIRecommendationPage;
