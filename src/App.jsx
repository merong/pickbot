import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import './App.css';
import Header from './components/common/Header';
import Dashboard from './pages/Dashboard';
import SinglePickChallenge from './pages/SinglePickChallenge';
import Tournament from './pages/Tournament';
import Profile from './pages/Profile';
import Leaderboard from './pages/Leaderboard';

function App() {
  return (
    <AppProvider>
      <Router>
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
          <Header />
          <main>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/games" element={<Dashboard />} />
              <Route path="/games/single-pick" element={<SinglePickChallenge />} />
              <Route path="/tournament" element={<Tournament />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/leaderboard" element={<Leaderboard />} />
            </Routes>
          </main>
          <footer className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 mt-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              <div className="text-center text-gray-600 dark:text-gray-400">
                <p className="mb-2">🤖 PickBot - AI Prediction Market Prototype</p>
                <p className="text-sm">
                  This is a demo application. All data is simulated and for demonstration purposes only.
                </p>
              </div>
            </div>
          </footer>
        </div>
      </Router>
    </AppProvider>
  );
}

export default App;
