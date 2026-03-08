import { useCallback } from 'react';
import axios from 'axios';
import type { Coin, PriceData, AIRecommendation, CoinDetails } from '../types';

const COINGECKO_API = 'https://api.coingecko.com/api/v3';
const CRYPTOCOMPARE_API = 'https://min-api.cryptocompare.com/data';

export const useCoinsAPI = () => {
  const fetchTopCoins = useCallback(async (): Promise<Coin[]> => {
    try {
      const response = await axios.get(`${COINGECKO_API}/coins/markets`, {
        params: {
          vs_currency: 'usd',
          order: 'market_cap_desc',
          per_page: 100,
          page: 1,
          sparkline: false,
          locale: 'en',
        },
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching coins:', error);
      throw error;
    }
  }, []);

  const fetchCoinDetails = useCallback(async (coinId: string): Promise<CoinDetails> => {
    try {
      const response = await axios.get(`${COINGECKO_API}/coins/${coinId}`, {
        params: {
          localization: true,
          tickers: false,
          market_data: true,
          community_data: false,
          developer_data: false,
        },
      });
      return response.data;
    } catch (error) {
      console.error(`Error fetching coin details for ${coinId}:`, error);
      throw error;
    }
  }, []);

  return { fetchTopCoins, fetchCoinDetails };
};

export const usePricesAPI = () => {
  const fetchMultiplePrices = useCallback(async (symbols: string[]): Promise<PriceData> => {
    if (symbols.length === 0) return {};
    
    try {
      const fsyms = symbols.join(',');
      const response = await axios.get(`${CRYPTOCOMPARE_API}/pricemulti`, {
        params: {
          fsyms,
          tsyms: 'USD',
        },
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching prices:', error);
      throw error;
    }
  }, []);

  return { fetchMultiplePrices };
};

export const useAIAPI = () => {
  const getAIRecommendation = useCallback(async (data: AIRecommendation): Promise<string> => {
    try {
      const apiKey = import.meta.env.VITE_OPENAI_API_KEY;
      
      if (!apiKey) {
        throw new Error('OpenAI API key not configured. Set VITE_OPENAI_API_KEY in .env');
      }

      const prompt = `Based on the following cryptocurrency market data, provide a brief investment recommendation (buy/hold/avoid) with a short explanation (2-3 sentences):

Coin: ${data.name}
Current Price (USD): $${data.current_price_usd.toFixed(2)}
Market Cap (USD): ${data.market_cap_usd ? '$' + data.market_cap_usd.toLocaleString() : 'N/A'}
24h Volume (USD): ${data.volume_24h_usd ? '$' + data.volume_24h_usd.toLocaleString() : 'N/A'}
30d Price Change: ${data.price_change_percentage_30d_in_currency?.toFixed(2) || 'N/A'}%
60d Price Change: ${data.price_change_percentage_60d_in_currency?.toFixed(2) || 'N/A'}%
200d Price Change: ${data.price_change_percentage_200d_in_currency?.toFixed(2) || 'N/A'}%

Format your response as: "[RECOMMENDATION: BUY/HOLD/AVOID] [Explanation]"`;

      const response = await axios.post('https://api.openai.com/v1/chat/completions', {
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'user',
            content: prompt,
          },
        ],
        temperature: 0.7,
        max_tokens: 200,
      }, {
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
      });

      return response.data.choices[0].message.content;
    } catch (error: any) {
      const errorMessage = error.response?.data?.error?.message || error.message || 'Unknown error';
      console.error('Error getting AI recommendation:', errorMessage);
      throw new Error(`AI recommendation failed: ${errorMessage}`);
    }
  }, []);

  return { getAIRecommendation };
};
