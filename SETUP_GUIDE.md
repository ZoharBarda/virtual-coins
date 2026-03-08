# 🚀 Cryptonite - Complete Setup & Usage Guide

## Project Overview

**Cryptonite** is a fully functional cryptocurrency dashboard SPA built with React + TypeScript + Redux. It provides real-time cryptocurrency data, interactive UI components, and AI-powered investment recommendations.

### ✅ What's Included

This project includes:

1. **4 Main Pages** with React Router:
   - Home page with paralax hero and coin selection
   - Live Reports page with real-time interactive chart
   - AI Advisor page with GPT-4 recommendations
   - About page with project information

2. **Complete Redux Store**:
   - Coin data management (fetched once, cached)
   - Selected coins tracking (localStorage persistence)
   - Search query state
   - Chart data management (up to 60 data points)

3. **Component Library**:
   - Responsive Navbar with search
   - CoinCard with expandable details
   - SelectCoinModal for managing selections
   - Styled components for modern UI

4. **Three API Integrations**:
   - CoinGecko API - Cryptocurrency market data
   - CryptoCompare API - Real-time prices
   - OpenAI API - AI recommendations

---

## 📋 Prerequisites

- **Node.js**: v16 or higher
- **npm**: v7 or higher
- **OpenAI API Key**: For AI recommendations (https://platform.openai.com/api-keys)

---

## 🛠️ Installation & Setup

### 1. Install Dependencies

All dependencies are already installed. To verify or update:

```bash
npm install
```

Installed packages include:
- `react` & `react-dom` - Core React library
- `react-router-dom` - URL routing
- `@reduxjs/toolkit` & `react-redux` - State management
- `recharts` - Chart visualization
- `styled-components` - CSS-in-JS styling
- `axios` - HTTP client

### 2. Configure Environment

Create or update `.env` file in the project root:

```bash
VITE_OPENAI_API_KEY=your_actual_api_key_here
```

**Important**: 
- Replace `your_actual_api_key_here` with your actual OpenAI API key
- The `.env` file is in `.gitignore` and should NEVER be committed
- Get your key from: https://platform.openai.com/api-keys

### 3. Start Development Server

```bash
npm run dev
```

The app will be available at: **http://localhost:5173**

---

## 🎨 Project Structure

```
src/
├── components/              # Reusable React components
│   ├── Navbar.tsx          # Navigation and search
│   ├── CoinCard.tsx        # Individual coin card
│   └── SelectCoinModal.tsx # Max 5 coins selection modal
│
├── pages/                   # Page-level components
│   ├── HomePage.tsx        # Top 100 coins display
│   ├── LiveReportsPage.tsx # Real-time chart
│   ├── AIRecommendationPage.tsx # AI suggestions
│   └── AboutPage.tsx       # Project info
│
├── store/                   # Redux state management
│   ├── cryptoSlice.ts      # Redux actions and reducers
│   └── store.ts            # Store configuration
│
├── hooks/                   # Custom React hooks
│   └── useAPIs.ts          # API interaction hooks
│
├── styles/                  # Styled components
│   └── styles.ts           # Global styled components
│
├── types.ts                 # TypeScript interfaces
├── App.tsx                  # Main app with routing
├── main.tsx                 # App entry point
└── index.css               # Global styles
```

---

## 📄 File Descriptions

### Core Files

**[App.tsx](src/App.tsx)**
- Sets up React Router with 4 routes
- Wraps app with Redux Provider
- Renders Navbar on all pages

**[main.tsx](src/main.tsx)**
- Application entry point
- Renders React app to DOM

**[types.ts](src/types.ts)**
- TypeScript interfaces for all data models:
  - `Coin` - Cryptocurrency data
  - `CoinDetails` - Extended coin information
  - `PriceData` - Price information
  - `ChartDataPoint` - Historical price data
  - `AIRecommendation` - AI data structure
  - `CryptoState` - Redux state shape

### Components

**[components/Navbar.tsx](src/components/Navbar.tsx)**
- Fixed navbar with logo & navigation links
- Search input that filters coins by name/symbol
- Case-insensitive, client-side only
- Dispatches `setSearchQuery` to Redux

**[components/CoinCard.tsx](src/components/CoinCard.tsx)**
- Displays individual cryptocurrency card
- Shows: image, name, symbol, price, 24h change
- "More Info" button with expandable details
- Toggle checkbox to select/deselect coin
- Fetches and displays prices in USD, EUR, ILS

**[components/SelectCoinModal.tsx](src/components/SelectCoinModal.tsx)**
- Modal that appears when trying to select 6th coin
- Shows radio buttons for the 5 already-selected coins
- Allows user to choose which coin to remove
- "Replace & Add" button to complete the swap
- Cannot close by clicking outside or pressing Esc

### Pages

**[pages/HomePage.tsx](src/pages/HomePage.tsx)**
- Parallax animated hero section with gradient
- "Top 100 Cryptocurrencies" section
- Grid of CoinCard components
- Error handling and loading states
- Filters coins based on search query
- Manages SelectCoinModal state

**[pages/LiveReportsPage.tsx](src/pages/LiveReportsPage.tsx)**
- Shows list of selected coins
- Recharts LineChart component
- Start/Stop/Clear buttons for data collection
- Fetches prices from CryptoCompare every second (one request for all coins)
- Displays up to 60 data points
- Shows time on X-axis, prices on Y-axis
- Different colors for each coin

**[pages/AIRecommendationPage.tsx](src/pages/AIRecommendationPage.tsx)**
- Lists only selected coins
- "Get Recommendation" button for each coin
- On click: fetches coin details + calls ChatGPT
- Displays market data:
  - Current price (USD)
  - Market cap (in billions)
  - 24h price change percentage
  - 30d, 60d, 200d price changes
- Shows AI recommendation with styling for sentiment

**[pages/AboutPage.tsx](src/pages/AboutPage.tsx)**
- Project description and features
- Technology stack display
- API sources and links
- Developer information
- Responsive layout

### Redux Store

**[store/cryptoSlice.ts](src/store/cryptoSlice.ts)**
- Redux state slice with actions:
  - `setCoins(coins)` - Store fetched coins
  - `setLoading(boolean)` - Loading state
  - `setError(message)` - Error handling
  - `setSearchQuery(query)` - Update search
  - `toggleSelectedCoin(coinId)` - Select/deselect
  - `removeSelectedCoin(coinId)` - Remove from selection
  - `setSelectedCoins(ids)` - Set multiple coins
  - `addChartDataPoint(data)` - Add price history
  - `clearChartData()` - Reset chart

**[store/store.ts](src/store/store.ts)**
- Configures Redux store
- Exports `RootState` type for TypeScript
- Exports `AppDispatch` type

### Custom Hooks

**[hooks/useAPIs.ts](src/hooks/useAPIs.ts)**

**useCoinsAPI()**
- `fetchTopCoins()` - GET CoinGecko top 100 coins
- `fetchCoinDetails(coinId)` - GET individual coin details

**usePricesAPI()**
- `fetchMultiplePrices(symbols)` - GET current prices for multiple coins

**useAIAPI()**
- `getAIRecommendation(data)` - POST to ChatGPT for analysis

---

## 🔑 How to Use the Application

### Home Page

1. **Browse Coins**: Scroll through the top 100 cryptocurrencies
2. **Search**: Use the search bar to filter by name or symbol
3. **View Details**: Click "More Info" button to expand coin details
   - Shows prices in USD, EUR, and ILS
   - Quick coin description
4. **Select Coins**: 
   - Click the toggle switch to select a coin
   - You can select up to 5 coins
   - Selection is saved to localStorage automatically
   - If you try to select a 6th coin, a modal appears to remove one first

### Live Reports Page

1. **View Selected Coins**: See list of your 5 selected coins
2. **Start Real-time Monitoring**: Click "Start Chart" button
3. **Watch Live Prices**: Chart updates every second
   - Each coin has a different color
   - X-axis shows time, Y-axis shows price
   - Last 60 seconds of data displayed
4. **Stop Collection**: Click "Stop" button to pause
5. **Clear Data**: Click "Clear Data" to reset and start fresh

### AI Advisor Page

1. **View Selected Coins**: Only your 5 selected coins are shown
2. **Get Recommendation**: Click "Get Recommendation" button
3. **Wait for Analysis**: AI analyzes market data
4. **View Results**: See buy/hold/avoid recommendation with explanation
5. **Market Data Shown**:
   - Current price
   - Market cap
   - 24h volume
   - 30d, 60d, 200d price changes

### About Page

- Learn about the project
- See technology stack
- View API sources
- Meet the developer

### Navigation

- Use navbar links to switch between pages
- Search works on all pages
- Selected coins are persistent (saved to localStorage)

---

## 🔌 API Documentation

### CoinGecko API

**Get Top 100 Coins**
```
GET https://api.coingecko.com/api/v3/coins/markets
Params:
  - vs_currency=usd
  - order=market_cap_desc
  - per_page=100
  - page=1
```

**Get Coin Details**
```
GET https://api.coingecko.com/api/v3/coins/{id}
Params:
  - localization=true
  - market_data=true
```

### CryptoCompare API

**Get Multiple Prices**
```
GET https://min-api.cryptocompare.com/data/pricemulti
Params:
  - fsyms=BTC,ETH,XRP    (comma-separated symbols)
  - tsyms=USD
```

### OpenAI ChatGPT API

**Get Recommendation**
```
POST https://api.openai.com/v1/chat/completions
Header:
  - Authorization: Bearer {VITE_OPENAI_API_KEY}
Body:
  - model: gpt-4-turbo
  - messages: [...system prompt...]
  - temperature: 0.7
  - max_tokens: 200
```

---

## 🎯 Key Features Explained

### Coin Selection Limit (Max 5)

The application enforces a maximum of 5 selected coins with the modal dialog:

1. User can select up to 5 coins freely
2. On 6th coin select attempt:
   - Modal appears automatically
   - Shows the 5 currently selected coins with radio buttons
   - User must choose 1 coin to remove
   - Cannot close modal without choosing
3. After selection:
   - Chosen coin is removed
   - New coin is added
   - localStorage is updated

### Real-time Chart

The Live Reports page efficiently handles real-time data:

1. **Single API Request**: One request fetches ALL selected coins
   ```javascript
   fetchMultiplePrices(['BTC', 'ETH', 'XRP', 'ADA', 'SOL'])
   // Returns: { BTC: {USD: 45000}, ETH: {USD: 2500}, ... }
   ```

2. **Redux Action**: Each second:
   - New ChartDataPoint is created
   - Added to Redux state
   - Old data points are pruned (keep last 60)

3. **Recharts Integration**:
   - LineChart renders from Redux data
   - Each selected coin gets a Line component
   - Different colors per coin
   - Tooltip on hover

### Local Storage Persistence

Selected coins are persisted using browser localStorage:

```javascript
// On selection change:
localStorage.setItem('selectedCoins', JSON.stringify(state.selectedCoins))

// On app startup:
const saved = JSON.parse(localStorage.getItem('selectedCoins') || '[]')
```

---

## ⚙️ Available Scripts

### Development
```bash
npm run dev
```
Runs dev server with HMR at http://localhost:5173

### Build
```bash
npm run build
```
Creates production build in `dist/` folder

### Preview
```bash
npm run preview
```
Preview production build locally

### Type Checking
```bash
npx tsc --noEmit
```
Check TypeScript without emitting JS

---

## 🔒 Security & Best Practices

### API Key Management

1. **Environment Variables**:
   - Store API keys in `.env` file
   - Never commit `.env` to version control
   - Use separate keys for dev/prod

2. **VITE Variables**:
   - Prefix with `VITE_` to expose to frontend
   - Client-side exposure is unavoidable for frontend APIs
   - For production, consider backend proxy

### Data Safety

1. **localStorage**: Only stores coin IDs, safe data
2. **Redux**: State is in-memory only
3. **API Keys**: Loaded from environment only

---

## 🎨 Styling Guide

### Color Scheme

| Element | Color | Usage |
|---------|-------|-------|
| Primary Gradient | #667eea → #764ba2 | Buttons, links, accents |
| Background | #1a1a2e → #16213e | Page backgrounds |
| Success/Up | #34d399 | Price increases, positive |
| Error/Down | #ff3b30 | Price decreases, negative |
| Text Primary | #ffffff | Main text |
| Text Secondary | rgba(255,255,255,0.7) | Helper text |

### Responsive Design

- Mobile: Single column layout
- Tablet: 2-3 column grid
- Desktop: 3-4 column grid
- Navbar: Responsive with flex wrapping
- Charts: Full height on all screens

---

## 🐛 Troubleshooting

### Issue: AI Recommendations Not Working

**Solution**:
1. Check `.env` file has correct `VITE_OPENAI_API_KEY`
2. Verify OpenAI account has credit/quota
3. Check API key hasn't expired
4. Look at browser console for error messages

### Issue: Chart Not Showing Data

**Solution**:
1. Ensure at least 1 coin is selected
2. Click "Start Chart" button (should show dots)
3. Wait 5+ seconds for data to accumulate
4. Check network tab for CryptoCompare API calls

### Issue: Selected Coins Not Persisting

**Solution**:
1. Check localStorage is enabled in browser
2. Check if browser extensions block localStorage
3. Try in private/incognito window
4. Clear browser cache and localStorage

### Issue: "CORS" or "Network" Errors

**Solution**:
- CoinGecko, CryptoCompare, and OpenAI should be accessible
- If blocked, check:
  - Internet connection
  - Firewall/proxy settings
  - Browser console for detailed errors

---

## 📚 Additional Resources

- [React Documentation](https://react.dev)
- [Redux Toolkit Docs](https://redux-toolkit.js.org)
- [React Router Guide](https://reactrouter.com)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)
- [Styled Components Docs](https://styled-components.com)
- [Recharts Documentation](https://recharts.org)
- [CoinGecko API Docs](https://www.coingecko.com/en/api)
- [OpenAI API Docs](https://platform.openai.com/docs)

---

## 📝 Notes for Developers

### Code Style

- All TypeScript with strict type checking
- Functional components with hooks
- Redux for global state only
- Styled-components for all CSS
- React Router v6 pattern

### Import Conventions

- Type-only imports use `import type`
- Value imports are normal
- Components are default exports
- Utilities are named exports

### Performance Notes

- Coins fetched once, cached in Redux
- Search is client-side (no API calls)
- Chart uses single API request per second
- Images don't come with dimensions (lazy load)

---

## ✨ Future Enhancement Ideas

1. **Watchlist Feature**: Save favorite coins
2. **Price Alerts**: Notify when price hits target
3. **Portfolio Tracking**: Track holdings and P&L
4. **Advanced Charts**: TradingView widget integration
5. **Export Data**: CSV/PDF export of recommendations
6. **Dark/Light Theme**: Toggle theme support
7. **Multiple Languages**: i18n support
8. **Mobile App**: React Native version

---

## 📞 Support

For issues or questions:
1. Check the Troubleshooting section above
2. Review error messages in browser console
3. Check API status pages for outages
4. Verify all environment variables are set

---

**Thank you for using Cryptonite! 🚀💰**

Built with React, TypeScript, and the power of crypto data.
