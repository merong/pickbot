import { useApp } from '../context/AppContext';

const Leaderboard = () => {
  const { leaderboard, user } = useApp();

  const getMedalEmoji = (rank) => {
    if (rank === 1) return '🥇';
    if (rank === 2) return '🥈';
    if (rank === 3) return '🥉';
    return rank;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-8">Leaderboard 🏆</h1>

      <div className="card mb-8">
        <div className="text-center py-6 border-b border-gray-200 dark:border-gray-700">
          <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">Your Rank</div>
          <div className="text-5xl font-bold text-primary-600 mb-2">
            #{leaderboard.findIndex(u => u.username === user.username) + 1}
          </div>
          <div className="text-lg text-gray-700 dark:text-gray-300">
            {user.totalPoints.toLocaleString()} points
          </div>
        </div>
      </div>

      <div className="card">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Top Players</h2>

        <div className="space-y-3">
          {leaderboard.map((player, index) => (
            <div
              key={index}
              className={`flex items-center justify-between p-4 rounded-lg transition-all ${
                player.username === user.username
                  ? 'bg-primary-100 dark:bg-primary-900/30 border-2 border-primary-500'
                  : 'bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600'
              }`}
            >
              <div className="flex items-center space-x-4 flex-1">
                <div className="text-3xl font-bold text-gray-400 dark:text-gray-500 w-12 text-center">
                  {getMedalEmoji(player.rank)}
                </div>
                <div className="text-4xl">{player.avatar}</div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-lg text-gray-900 dark:text-gray-100">
                      {player.username}
                    </span>
                    {player.username === user.username && (
                      <span className="px-2 py-1 bg-primary-600 text-white text-xs rounded-full">
                        You
                      </span>
                    )}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    {player.wins} wins • {player.winRate.toFixed(1)}% win rate
                  </div>
                </div>
              </div>

              <div className="text-right">
                <div className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">
                  {player.points.toLocaleString()}
                </div>
                <div className="text-sm text-gray-500 dark:text-gray-400">points</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 card bg-blue-50 dark:bg-blue-900/20">
        <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-2">How Rankings Work</h3>
        <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
          <li>• Rankings are based on total points earned</li>
          <li>• Win more games to earn points and climb the leaderboard</li>
          <li>• Bonus points are awarded for win streaks and achievements</li>
          <li>• Leaderboard updates in real-time</li>
        </ul>
      </div>
    </div>
  );
};

export default Leaderboard;
