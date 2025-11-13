import { useApp } from '../context/AppContext';
import { Link } from 'react-router-dom';
import BotList from '../components/bot/BotList';
import PerformanceBarChart from '../components/charts/PerformanceBarChart';

const Dashboard = () => {
  const { user, bots, dailyQuests, userHistory } = useApp();

  const recentHistory = userHistory.slice(0, 5);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Welcome Section */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-2">
          Welcome back, {user.username}! 👋
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Ready to pick the winning AI bot? Your current streak: {user.stats.currentStreak} 🔥
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="card bg-gradient-to-br from-blue-500 to-blue-600 text-white">
          <div className="text-sm opacity-90 mb-1">Total Points</div>
          <div className="text-3xl font-bold">{user.totalPoints.toLocaleString()}</div>
          <div className="text-sm opacity-75 mt-2">Level {user.level}</div>
        </div>

        <div className="card bg-gradient-to-br from-green-500 to-green-600 text-white">
          <div className="text-sm opacity-90 mb-1">Win Rate</div>
          <div className="text-3xl font-bold">{user.stats.winRate.toFixed(1)}%</div>
          <div className="text-sm opacity-75 mt-2">{user.stats.wins} / {user.stats.totalGames} games</div>
        </div>

        <div className="card bg-gradient-to-br from-purple-500 to-purple-600 text-white">
          <div className="text-sm opacity-90 mb-1">Best Streak</div>
          <div className="text-3xl font-bold">{user.stats.bestStreak}</div>
          <div className="text-sm opacity-75 mt-2">Current: {user.stats.currentStreak}</div>
        </div>

        <div className="card bg-gradient-to-br from-yellow-500 to-yellow-600 text-white">
          <div className="text-sm opacity-90 mb-1">Total Earnings</div>
          <div className="text-3xl font-bold">{user.stats.totalEarnings.toLocaleString()}</div>
          <div className="text-sm opacity-75 mt-2">All time</div>
        </div>
      </div>

      {/* Daily Quests */}
      {dailyQuests.length > 0 && (
        <div className="card mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Daily Quests 📋</h2>
            <span className="text-sm text-gray-500 dark:text-gray-400">{dailyQuests.length} active</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {dailyQuests.map(quest => (
              <div key={quest.id} className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                <div className="flex items-start space-x-3">
                  <span className="text-3xl">{quest.icon}</span>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 dark:text-gray-100">{quest.title}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{quest.description}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex-1 bg-gray-200 dark:bg-gray-600 rounded-full h-2 mr-3">
                        <div
                          className="bg-primary-600 h-2 rounded-full transition-all"
                          style={{ width: `${(quest.progress / quest.target) * 100}%` }}
                        ></div>
                      </div>
                      <span className="text-xs font-medium text-gray-700 dark:text-gray-300">
                        {quest.progress}/{quest.target}
                      </span>
                    </div>
                    <div className="mt-2 text-sm text-yellow-600 dark:text-yellow-400 font-semibold">
                      Reward: +{quest.reward} points
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Game Modes */}
      <div className="card mb-8">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">Game Modes 🎮</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link to="/games/single-pick" className="group">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-lg p-6 hover:shadow-lg transition-all border-2 border-transparent group-hover:border-blue-500">
              <span className="text-4xl mb-3 block">🎯</span>
              <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-2">Single Pick Challenge</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Choose one bot and predict the market movement in 5 minutes
              </p>
            </div>
          </Link>

          <Link to="/tournament" className="group">
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 rounded-lg p-6 hover:shadow-lg transition-all border-2 border-transparent group-hover:border-purple-500">
              <span className="text-4xl mb-3 block">🏆</span>
              <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-2">Bot Tournament</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Watch bots compete in elimination-style tournaments
              </p>
            </div>
          </Link>

          <div className="group cursor-not-allowed opacity-60">
            <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-lg p-6">
              <span className="text-4xl mb-3 block">🎲</span>
              <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-2">Group Betting</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Coming soon: Create groups and compete with friends
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      {recentHistory.length > 0 && (
        <div className="card mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Recent Activity 📊</h2>
            <Link to="/profile" className="text-sm text-primary-600 hover:text-primary-700">
              View all →
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 dark:bg-gray-700">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Bot</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Amount</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Prediction</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Result</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Reward</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                {recentHistory.map(item => (
                  <tr key={item.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                    <td className="px-4 py-3 text-sm font-medium text-gray-900 dark:text-gray-100">{item.botName}</td>
                    <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-400">{item.amount}</td>
                    <td className="px-4 py-3 text-sm">
                      <span className={`px-2 py-1 rounded text-xs font-semibold ${
                        item.prediction === 'up' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                      }`}>
                        {item.prediction.toUpperCase()}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm">
                      <span className={`px-2 py-1 rounded text-xs font-semibold ${
                        item.result === 'win' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                      }`}>
                        {item.result.toUpperCase()}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm font-semibold text-gray-900 dark:text-gray-100">
                      {item.reward > 0 ? `+${item.reward}` : item.reward}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-500 dark:text-gray-400">
                      {new Date(item.timestamp).toLocaleTimeString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Performance Chart */}
      <div className="mb-8">
        <PerformanceBarChart bots={bots} />
      </div>

      {/* Bot List */}
      <BotList />
    </div>
  );
};

export default Dashboard;
