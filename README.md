# Cryptonite - Cryptocurrency Dashboard

A professional single-page application (SPA) for real-time cryptocurrency insights with AI-powered investment recommendations.

## Features

- **Home Page**: Browse and search the top 100 cryptocurrencies
  - Parallax hero section
  - Real-time coin cards with price data
  - Toggle to select up to 5 coins (localStorage persistence)
  - Expandable "More Info" showing prices in USD, EUR, and ILS
  - Dialog modal to manage selected coins (max 5)

- **Live Reports Page**: Real-time price chart
  - Interactive line chart showing price history
  - Updates every second from CryptoCompare API
  - Track multiple selected coins simultaneously
  - Start/Stop/Clear controls

- **AI Advisor Page**: AI-powered investment recommendations
  - Get recommendations from GPT-4 for each selected coin
  - Display market data including price changes, market cap, and volume
  - Buy/Hold/Avoid suggestions with explanations

- **About Page**: Project information and developer details

- **Navbar**: 
  - Navigation links to all pages
  - Client-side search filter for coins (no API calls)
  - Responsive design

## Tech Stack

- **Frontend Framework**: React 18 + TypeScript
- **State Management**: Redux Toolkit
- **Routing**: React Router
- **Charting**: Recharts
- **Styling**: Styled Components
- **Build Tool**: Vite
- **HTTP Client**: Axios

## APIs Used

1. **CoinGecko** - Coin market data
   - GET `/coins/markets` - Top 100 coins
   - GET `/coins/{id}` - Detailed coin information

2. **CryptoCompare** - Real-time price data
   - GET `/pricemulti` - Multiple coin prices

3. **OpenAI ChatGPT** - AI recommendations
   - POST `/v1/chat/completions` - Generate investment advice

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd project2
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

Edit `.env` and add your OpenAI API key:
```
VITE_OPENAI_API_KEY=your_openai_api_key_here
```

⚠️ **Important**: Never commit the `.env` file. It's already in `.gitignore`.

### Development

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Build

Create a production build:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## Project Structure

```
src/
├── components/          # Reusable components
│   ├── Navbar.tsx       # Navigation bar
│   ├── CoinCard.tsx     # Coin display card
│   └── SelectCoinModal.tsx # Modal for managing selections
├── pages/               # Page components
│   ├── HomePage.tsx     # Main coins listing
│   ├── LiveReportsPage.tsx # Real-time chart
│   ├── AIRecommendationPage.tsx # AI recommendations
│   └── AboutPage.tsx    # Project info
├── store/               # Redux store
│   ├── cryptoSlice.ts   # Redux slice
│   └── store.ts         # Store configuration
├── hooks/               # Custom React hooks
│   └── useAPIs.ts       # API hook functions
├── styles/              # Styled components
│   └── styles.ts        # Global styled components
├── types.ts             # TypeScript interfaces
├── App.tsx              # Main app component
└── main.tsx             # Entry point
```

## Key Features Explained

### Coin Selection
- Users can select up to 5 coins from the home page
- Selection is persisted in localStorage
- If trying to select a 6th coin, a modal appears to remove one first
- Clicking outside/Esc will NOT allow the 6th coin to be selected

### Live Price Chart
- Connects to all selected coins
- Fetches prices every second using a single API request for all coins
- Displays up to 60 data points (60 seconds of history)
- Automatic cleanup of old data points

### AI Recommendations
- Only shows coins that have been selected
- Fetches current market data then sends to ChatGPT
- AI provides buy/hold/avoid advice with reasoning
- Includes 30d, 60d, and 200d price change analysis

### Search Functionality
- Client-side only (no API calls)
- Searches by coin name OR symbol
- Case-insensitive
- Updates in real-time as you type

## Performance Optimizations

- Coins are fetched once and cached in Redux
- Search uses existing Redux array (no API calls)
- Live chart uses single API request for all coins per second
- Recharts is optimized with `isAnimationActive={false}`
- Images are lazy-loaded
- Styled components provide CSS-in-JS benefits

## Styling

The application uses a modern gradient-based dark theme:
- Primary gradient: #667eea to #764ba2
- Background: Linear gradient from #1a1a2e to #16213e
- Accent color: #34d399 (emerald green)
- All components are fully responsive

## Environment Variables

The app requires the following environment variables:

```
VITE_OPENAI_API_KEY=sk-proj-your_api_key_here
```

Get your OpenAI API key from: https://platform.openai.com/api-keys

**Note**: This key should never be committed to version control.

## Troubleshooting

### AI Recommendations not working
- Ensure `VITE_OPENAI_API_KEY` is set correctly in `.env`
- Check that your OpenAI account has available credits
- Verify the API key has not expired

### Chart not showing data
- Make sure at least one coin is selected
- Click "Start Chart" to begin fetching data
- Wait a few seconds for data to accumulate

### Coins not persisting after refresh
- Check browser localStorage is enabled
- Verify no browser extensions are blocking localStorage

## API Rate Limits

- **CoinGecko**: Free tier allows reasonable requests
- **CryptoCompare**: Free API with rate limits
- **OpenAI**: Depends on your account plan and credits

## Security Notes

1. Never expose your OpenAI API key in client-side code beyond using environment variables
2. For production, consider creating a backend proxy for API calls
3. API keys should be rotated regularly
4. Use separate keys for development and production

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - feel free to use this project for any purpose.

## Support

For issues or questions, please check the GitHub issues or create a new one.

---

Built with ❤️ using React, TypeScript, and the power of crypto data
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
