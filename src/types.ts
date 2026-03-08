// Coin data from CoinGecko API
export interface Coin {
  id: string;
  symbol: string;
  name: string;
  image: string;
  current_price: number;
  market_cap_rank: number;
  market_cap: number | null;
  total_volume: number | null;
  price_change_percentage_24h: number | null;
  circulating_supply: number | null;
  max_supply: number | null;
  ath: number | null;
  atl: number | null;
}

// Extended coin data for More Info modal
export interface CoinDetails {
  id: string;
  symbol: string;
  name: string;
  image?: {
    large?: string;
    small?: string;
    thumb?: string;
  };
  description?: {
    en: string;
  };
  links?: {
    homepage?: string[];
    blockchain_site?: string[];
  };
  market_data?: {
    current_price?: {
      usd: number;
      eur: number;
      ils: number;
    };
    market_cap?: {
      usd: number | null;
    };
    total_volume?: {
      usd: number | null;
    };
    price_change_percentage_30d_in_currency?: {
      usd: number | null;
    };
    price_change_percentage_60d_in_currency?: {
      usd: number | null;
    };
    price_change_percentage_200d_in_currency?: {
      usd: number | null;
    };
  };
}

// Market price data from CryptoCompare
export interface PriceData {
  [symbol: string]: {
    USD: number;
  };
}

// Chart data point for Live Reports
export interface ChartDataPoint {
  timestamp: number;
  prices: {
    [symbol: string]: number;
  };
}

// AI Recommendation response
export interface AIRecommendation {
  name: string;
  current_price_usd: number;
  market_cap_usd: number | null;
  volume_24h_usd: number | null;
  price_change_percentage_30d_in_currency: number | null;
  price_change_percentage_60d_in_currency: number | null;
  price_change_percentage_200d_in_currency: number | null;
}

export interface AIResponse {
  coinId: string;
  recommendation: string;
  reasoning: string;
}

// Redux store state types
export interface CryptoState {
  coins: Coin[];
  selectedCoins: string[]; // coin IDs
  searchQuery: string;
  loading: boolean;
  error: string | null;
  chartData: ChartDataPoint[];
}
