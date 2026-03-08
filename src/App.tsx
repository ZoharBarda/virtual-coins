import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './store/store';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import LiveReportsPage from './pages/LiveReportsPage';
import AIRecommendationPage from './pages/AIRecommendationPage';
import AboutPage from './pages/AboutPage';
import './App.css';

function App() {
  return (
    <Provider store={store}>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/live-reports" element={<LiveReportsPage />} />
          <Route path="/ai" element={<AIRecommendationPage />} />
          <Route path="/about" element={<AboutPage />} />
        </Routes>
      </Router>
    </Provider>
  );
}

export default App;
