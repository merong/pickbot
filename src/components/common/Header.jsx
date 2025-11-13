import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';

const Header = () => {
  const { user } = useApp();

  return (
    <header className="bg-white dark:bg-gray-800 shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <span className="text-3xl">🤖</span>
              <span className="text-xl font-bold text-primary-600">PickBot</span>
            </Link>
          </div>

          <nav className="hidden md:flex space-x-6">
            <Link to="/" className="text-gray-700 dark:text-gray-300 hover:text-primary-600 transition">
              Dashboard
            </Link>
            <Link to="/games" className="text-gray-700 dark:text-gray-300 hover:text-primary-600 transition">
              Games
            </Link>
            <Link to="/tournament" className="text-gray-700 dark:text-gray-300 hover:text-primary-600 transition">
              Tournament
            </Link>
            <Link to="/leaderboard" className="text-gray-700 dark:text-gray-300 hover:text-primary-600 transition">
              Leaderboard
            </Link>
          </nav>

          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 bg-yellow-100 dark:bg-yellow-900 px-4 py-2 rounded-lg">
              <span className="text-xl">💰</span>
              <span className="font-bold text-yellow-700 dark:text-yellow-300">
                {user.totalPoints.toLocaleString()}
              </span>
            </div>
            <Link to="/profile" className="flex items-center space-x-2 hover:opacity-80 transition">
              <span className="text-2xl">{user.avatar}</span>
              <div className="hidden lg:block text-sm">
                <div className="font-semibold text-gray-900 dark:text-gray-100">{user.username}</div>
                <div className="text-gray-500 dark:text-gray-400">Level {user.level}</div>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
