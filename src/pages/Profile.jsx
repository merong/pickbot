import { useApp } from '../context/AppContext';
import RewardHistoryChart from '../components/charts/RewardHistoryChart';

const Profile = () => {
  const { user, userHistory } = useApp();

  const experiencePercent = (user.experience / user.experienceToNextLevel) * 100;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-8">User Profile 👤</h1>

      {/* Profile Header */}
      <div className="card mb-8 bg-gradient-to-br from-primary-500 to-purple-600 text-white">
        <div className="flex items-center space-x-6">
          <div className="text-8xl">{user.avatar}</div>
          <div className="flex-1">
            <h2 className="text-3xl font-bold mb-2">{user.username}</h2>
            <div className="text-lg opacity-90 mb-4">{user.email}</div>
            <div className="flex items-center space-x-6">
              <div>
                <div className="text-sm opacity-75">Level</div>
                <div className="text-2xl font-bold">{user.level}</div>
              </div>
              <div>
                <div className="text-sm opacity-75">Total Points</div>
                <div className="text-2xl font-bold">{user.totalPoints.toLocaleString()}</div>
              </div>
              <div>
                <div className="text-sm opacity-75">Member Since</div>
                <div className="text-lg">{new Date(user.joinDate).toLocaleDateString()}</div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6">
          <div className="flex justify-between text-sm mb-2">
            <span>Experience to Level {user.level + 1}</span>
            <span>{user.experience} / {user.experienceToNextLevel} XP</span>
          </div>
          <div className="w-full bg-white/20 rounded-full h-3">
            <div
              className="bg-white h-3 rounded-full transition-all"
              style={{ width: `${experiencePercent}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="card">
          <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Total Games</div>
          <div className="text-3xl font-bold text-gray-900 dark:text-gray-100">
            {user.stats.totalGames}
          </div>
          <div className="text-sm text-gray-500 dark:text-gray-400 mt-2">
            {user.stats.wins}W - {user.stats.losses}L
          </div>
        </div>

        <div className="card">
          <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Win Rate</div>
          <div className="text-3xl font-bold text-green-600">
            {user.stats.winRate.toFixed(1)}%
          </div>
          <div className="text-sm text-gray-500 dark:text-gray-400 mt-2">
            {user.stats.wins} wins
          </div>
        </div>

        <div className="card">
          <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Current Streak</div>
          <div className="text-3xl font-bold text-orange-600">
            {user.stats.currentStreak} 🔥
          </div>
          <div className="text-sm text-gray-500 dark:text-gray-400 mt-2">
            Best: {user.stats.bestStreak}
          </div>
        </div>

        <div className="card">
          <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Total Earnings</div>
          <div className="text-3xl font-bold text-yellow-600">
            {user.stats.totalEarnings.toLocaleString()}
          </div>
          <div className="text-sm text-gray-500 dark:text-gray-400 mt-2">
            All time
          </div>
        </div>
      </div>

      {/* Reward History Chart */}
      {userHistory.length > 0 && (
        <div className="mb-8">
          <RewardHistoryChart history={userHistory} />
        </div>
      )}

      {/* Badges */}
      <div className="card mb-8">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Badges & Achievements 🏅</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {user.badges.map(badge => (
            <div
              key={badge.id}
              className={`text-center p-4 rounded-lg transition-all ${
                badge.unlocked
                  ? 'bg-gradient-to-br from-yellow-100 to-yellow-200 dark:from-yellow-900/30 dark:to-yellow-800/30'
                  : 'bg-gray-100 dark:bg-gray-700 opacity-50 grayscale'
              }`}
            >
              <div className="text-4xl mb-2">{badge.icon}</div>
              <div className="font-bold text-sm text-gray-900 dark:text-gray-100 mb-1">
                {badge.name}
              </div>
              <div className="text-xs text-gray-600 dark:text-gray-400">
                {badge.description}
              </div>
              {badge.unlocked && (
                <div className="mt-2 text-xs font-semibold text-green-600 dark:text-green-400">
                  ✓ Unlocked
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Recent Achievements */}
      {user.achievements.length > 0 && (
        <div className="card mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Recent Achievements 🎖️</h2>
          <div className="space-y-3">
            {user.achievements.map(achievement => (
              <div
                key={achievement.id}
                className="flex items-center justify-between bg-gray-50 dark:bg-gray-700 rounded-lg p-4"
              >
                <div>
                  <div className="font-bold text-gray-900 dark:text-gray-100">
                    {achievement.title}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    {new Date(achievement.date).toLocaleDateString()}
                  </div>
                </div>
                <div className="text-yellow-600 dark:text-yellow-400 font-bold">
                  +{achievement.points} points
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Game History */}
      {userHistory.length > 0 && (
        <div className="card">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Game History 📊</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 dark:bg-gray-700">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">
                    Time
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">
                    Bot
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">
                    Bet
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">
                    Prediction
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">
                    Result
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">
                    Reward
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                {userHistory.map(item => (
                  <tr key={item.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                    <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-400">
                      {new Date(item.timestamp).toLocaleString()}
                    </td>
                    <td className="px-4 py-3 text-sm font-medium text-gray-900 dark:text-gray-100">
                      {item.botName}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-400">
                      {item.amount.toLocaleString()}
                    </td>
                    <td className="px-4 py-3 text-sm">
                      <span className={`px-2 py-1 rounded text-xs font-semibold ${
                        item.prediction === 'up'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-red-100 text-red-700'
                      }`}>
                        {item.prediction.toUpperCase()}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm">
                      <span className={`px-2 py-1 rounded text-xs font-semibold ${
                        item.result === 'win'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-red-100 text-red-700'
                      }`}>
                        {item.result.toUpperCase()}
                      </span>
                    </td>
                    <td className={`px-4 py-3 text-sm font-bold ${
                      item.reward > 0 ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {item.reward > 0 ? '+' : ''}{item.reward.toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;
