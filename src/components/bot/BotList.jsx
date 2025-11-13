import { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import BotCard from './BotCard';

const BotList = () => {
  const { bots } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('accuracy');
  const [filterRisk, setFilterRisk] = useState('all');

  const filteredAndSortedBots = useMemo(() => {
    let filtered = bots;

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(bot =>
        bot.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        bot.strategy.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by risk level
    if (filterRisk !== 'all') {
      filtered = filtered.filter(bot => bot.riskLevel === filterRisk);
    }

    // Sort
    const sorted = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'accuracy':
          return b.accuracy - a.accuracy;
        case 'return':
          return b.fiveMinReturn - a.fiveMinReturn;
        case 'trades':
          return b.totalTrades - a.totalTrades;
        case 'winRate':
          return b.winRate - a.winRate;
        default:
          return 0;
      }
    });

    return sorted;
  }, [bots, searchTerm, sortBy, filterRisk]);

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
        <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-gray-100">AI Trading Bots</h2>

        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Search bots by name or strategy..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
            />
          </div>

          <div className="flex gap-2">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
            >
              <option value="accuracy">Sort by Accuracy</option>
              <option value="return">Sort by Return</option>
              <option value="trades">Sort by Trades</option>
              <option value="winRate">Sort by Win Rate</option>
            </select>

            <select
              value={filterRisk}
              onChange={(e) => setFilterRisk(e.target.value)}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
            >
              <option value="all">All Risk Levels</option>
              <option value="low">Low Risk</option>
              <option value="medium">Medium Risk</option>
              <option value="high">High Risk</option>
            </select>
          </div>
        </div>

        <div className="text-sm text-gray-600 dark:text-gray-400 mb-4">
          Showing {filteredAndSortedBots.length} bot{filteredAndSortedBots.length !== 1 ? 's' : ''}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAndSortedBots.map(bot => (
          <BotCard key={bot.id} bot={bot} />
        ))}
      </div>

      {filteredAndSortedBots.length === 0 && (
        <div className="text-center py-12">
          <span className="text-6xl mb-4 block">🔍</span>
          <p className="text-xl text-gray-600 dark:text-gray-400">No bots found matching your criteria</p>
        </div>
      )}
    </div>
  );
};

export default BotList;
