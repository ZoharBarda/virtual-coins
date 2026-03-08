import styled from 'styled-components';
import { useEffect, useState, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addChartDataPoint, clearChartData } from '../store/cryptoSlice';
import type { RootState } from '../store/store';
import { usePricesAPI } from '../hooks/useAPIs';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { PageWrapper, Container, Button } from '../styles/styles';

const ChartContainer = styled.div`
  background: rgba(255, 255, 255, 0.05);
  border-radius: 10px;
  padding: 20px;
  margin: 30px 0;
  border: 1px solid rgba(255, 255, 255, 0.1);
`;

const InfoSection = styled.div`
  background: rgba(102, 126, 234, 0.1);
  border: 1px solid rgba(102, 126, 234, 0.3);
  padding: 20px;
  border-radius: 10px;
  margin: 20px 0;
  color: rgba(255, 255, 255, 0.8);
`;

const NoCoinsMessage = styled.div`
  text-align: center;
  padding: 60px 20px;
  color: rgba(255, 255, 255, 0.6);

  h2 {
    color: #667eea;
    margin-bottom: 10px;
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 10px;
  margin: 20px 0;
  flex-wrap: wrap;

  button {
    flex: 1;
    min-width: 150px;
  }
`;

const COLORS = ['#667eea', '#764ba2', '#f093fb', '#4facfe', '#00f2fe', '#43e97b'];

interface ChartDataDisplayPoint {
  time: string;
  [key: string]: string | number;
}

const LiveReportsPage = () => {
  const dispatch = useDispatch();
  const selectedCoins = useSelector((state: RootState) => state.crypto.selectedCoins);
  const coins = useSelector((state: RootState) => state.crypto.coins);
  const chartData = useSelector((state: RootState) => state.crypto.chartData);
  
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const { fetchMultiplePrices } = usePricesAPI();

  const selectedCoinDetails = coins.filter(c => selectedCoins.includes(c.id));

  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  const startChart = async () => {
    if (selectedCoins.length === 0) {
      alert('Please select at least one coin first');
      return;
    }

    setIsRunning(true);
    dispatch(clearChartData());

    // Fetch initial data
    const symbols = selectedCoinDetails.map(c => c.symbol.toUpperCase());

    const fetchAndAddData = async () => {
      try {
        const prices = await fetchMultiplePrices(symbols);
        const dataPoint = {
          timestamp: Date.now(),
          prices: {} as { [key: string]: number },
        };

        Object.entries(prices).forEach(([symbol, data]: [string, any]) => {
          dataPoint.prices[symbol] = data.USD;
        });

        dispatch(addChartDataPoint(dataPoint));
      } catch (error) {
        console.error('Error fetching prices:', error);
      }
    };

    // Fetch immediately first time
    await fetchAndAddData();

    // Then fetch every second
    intervalRef.current = setInterval(fetchAndAddData, 1000);
  };

  const stopChart = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setIsRunning(false);
  };

  const clearData = () => {
    dispatch(clearChartData());
    stopChart();
  };

  // Transform chart data for recharts
  const displayData: ChartDataDisplayPoint[] = chartData.map((point) => {
    const display: ChartDataDisplayPoint = {
      time: new Date(point.timestamp).toLocaleTimeString(),
    };

    Object.entries(point.prices).forEach(([symbol, price]) => {
      display[symbol] = price;
    });

    return display;
  });

  if (selectedCoins.length === 0) {
    return (
      <PageWrapper>
        <NoCoinsMessage>
          <h2>📊 No Coins Selected</h2>
          <p>Please go to Home page and select up to 5 coins to view live price chart.</p>
        </NoCoinsMessage>
      </PageWrapper>
    );
  }

  return (
    <PageWrapper>
      <Container>
        <h1 style={{ textAlign: 'center', marginTop: 40 }}>📊 Live Reports</h1>

        <InfoSection>
          <p>
            <strong>Monitoring {selectedCoinDetails.length} coin(s):</strong>{' '}
            {selectedCoinDetails.map(c => c.symbol.toUpperCase()).join(', ')}
          </p>
          <p>Fetching prices every second from CryptoCompare in real-time.</p>
        </InfoSection>

        <ButtonGroup>
          <Button
            onClick={startChart}
            disabled={isRunning}
            style={{ opacity: isRunning ? 0.5 : 1 }}
          >
            {isRunning ? '▶️ Running...' : '▶️ Start Chart'}
          </Button>
          <Button
            onClick={stopChart}
            disabled={!isRunning}
            style={{ opacity: !isRunning ? 0.5 : 1 }}
          >
            ⏹️ Stop
          </Button>
          <Button
            onClick={clearData}
            style={{ background: 'rgba(255, 59, 48, 0.5)' }}
          >
            🗑️ Clear Data
          </Button>
        </ButtonGroup>

        {chartData.length > 0 && (
          <ChartContainer>
            <h3>Price History (Last {chartData.length} seconds)</h3>
            <ResponsiveContainer width="100%" height={400}>
              <LineChart data={displayData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
                <XAxis
                  dataKey="time"
                  stroke="rgba(255, 255, 255, 0.5)"
                  tick={{ fontSize: 12 }}
                />
                <YAxis
                  stroke="rgba(255, 255, 255, 0.5)"
                  tick={{ fontSize: 12 }}
                />
                <Tooltip
                  contentStyle={{
                    background: 'rgba(0, 0, 0, 0.8)',
                    border: 'none',
                    borderRadius: '5px',
                    color: '#fff',
                  }}
                />
                <Legend />
                {selectedCoinDetails.map((coin, index) => (
                  <Line
                    key={coin.id}
                    type="monotone"
                    dataKey={coin.symbol.toUpperCase()}
                    stroke={COLORS[index % COLORS.length]}
                    dot={false}
                    isAnimationActive={false}
                    strokeWidth={2}
                  />
                ))}
              </LineChart>
            </ResponsiveContainer>
          </ChartContainer>
        )}

        {isRunning && chartData.length === 0 && (
          <div style={{ textAlign: 'center', padding: '40px 20px', color: 'rgba(255, 255, 255, 0.6)' }}>
            ⏳ Fetching data...
          </div>
        )}

        {!isRunning && chartData.length === 0 && (
          <div style={{ textAlign: 'center', padding: '40px 20px', color: 'rgba(255, 255, 255, 0.6)' }}>
            📈 Click "Start Chart" to begin real-time monitoring
          </div>
        )}
      </Container>
    </PageWrapper>
  );
};

export default LiveReportsPage;
