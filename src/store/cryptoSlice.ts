import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { CryptoState, Coin, ChartDataPoint } from '../types';

const initialState: CryptoState = {
  coins: [],
  selectedCoins: JSON.parse(localStorage.getItem('selectedCoins') || '[]'),
  searchQuery: '',
  loading: false,
  error: null,
  chartData: [],
};

const cryptoSlice = createSlice({
  name: 'crypto',
  initialState,
  reducers: {
    setCoins: (state, action: PayloadAction<Coin[]>) => {
      state.coins = action.payload;
      state.loading = false;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },
    toggleSelectedCoin: (state, action: PayloadAction<string>) => {
      const coinId = action.payload;
      const index = state.selectedCoins.indexOf(coinId);
      
      if (index > -1) {
        state.selectedCoins.splice(index, 1);
      } else {
        state.selectedCoins.push(coinId);
      }
      
      // Persist to localStorage
      localStorage.setItem('selectedCoins', JSON.stringify(state.selectedCoins));
    },
    removeSelectedCoin: (state, action: PayloadAction<string>) => {
      const coinId = action.payload;
      state.selectedCoins = state.selectedCoins.filter(id => id !== coinId);
      localStorage.setItem('selectedCoins', JSON.stringify(state.selectedCoins));
    },
    setSelectedCoins: (state, action: PayloadAction<string[]>) => {
      state.selectedCoins = action.payload;
      localStorage.setItem('selectedCoins', JSON.stringify(state.selectedCoins));
    },
    addChartDataPoint: (state, action: PayloadAction<ChartDataPoint>) => {
      state.chartData.push(action.payload);
      // Keep only last 60 data points
      if (state.chartData.length > 60) {
        state.chartData.shift();
      }
    },
    clearChartData: (state) => {
      state.chartData = [];
    },
  },
});

export const {
  setCoins,
  setLoading,
  setError,
  setSearchQuery,
  toggleSelectedCoin,
  removeSelectedCoin,
  setSelectedCoins,
  addChartDataPoint,
  clearChartData,
} = cryptoSlice.actions;

export default cryptoSlice.reducer;
