import { Link } from 'react-router-dom';

const BotCard = ({ bot }) => {
  const getRiskColor = (risk) => {
    switch (risk) {
      case 'high':
        return 'text-red-600 bg-red-100 dark:bg-red-900/30';
      case 'medium':
        return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/30';
      case 'low':
        return 'text-green-600 bg-green-100 dark:bg-green-900/30';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const getReturnColor = (returnValue) => {
    return returnValue >= 10 ? 'text-green-600' : returnValue >= 5 ? 'text-yellow-600' : 'text-gray-600';
  };

  return (
    <div className="card hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <span className="text-4xl">{bot.avatar}</span>
          <div>
            <h3 className="font-bold text-lg text-gray-900 dark:text-gray-100">{bot.name}</h3>
            <div className="flex items-center space-x-2 mt-1">
              <span className={`px-2 py-1 rounded text-xs font-semibold ${getRiskColor(bot.riskLevel)}`}>
                {bot.riskLevel.toUpperCase()}
              </span>
              <span className="text-sm text-gray-500 dark:text-gray-400">
                {bot.totalTrades} trades
              </span>
            </div>
          </div>
        </div>
      </div>

      <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
        {bot.strategy}
      </p>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3">
          <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">Accuracy</div>
          <div className="text-2xl font-bold text-primary-600">{bot.accuracy}%</div>
        </div>
        <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3">
          <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">5min Return</div>
          <div className={`text-2xl font-bold ${getReturnColor(bot.fiveMinReturn)}`}>
            {bot.fiveMinReturn > 0 ? '+' : ''}{bot.fiveMinReturn}%
          </div>
        </div>
      </div>

      <div className="mb-4">
        <div className="text-xs text-gray-500 dark:text-gray-400 mb-2">Current Holdings</div>
        <div className="flex flex-wrap gap-2">
          {bot.currentHoldings.map((holding, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded text-xs font-medium"
            >
              {holding}
            </span>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
        <div className="text-sm text-gray-600 dark:text-gray-400">
          Win Rate: <span className="font-semibold text-gray-900 dark:text-gray-100">
            {(bot.winRate * 100).toFixed(1)}%
          </span>
        </div>
        <Link to={`/games/single-pick?bot=${bot.id}`}>
          <button className="btn-primary text-sm">
            Pick This Bot
          </button>
        </Link>
      </div>
    </div>
  );
};

export default BotCard;
