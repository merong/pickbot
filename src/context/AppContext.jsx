import { createContext, useContext, useState } from 'react';
import { mockUser, mockLeaderboard, mockDailyQuests } from '../data/mockUserData';
import { mockBots } from '../data/mockBots';
import { mockUserHistory } from '../data/mockMarketData';

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(mockUser);
  const [bots] = useState(mockBots);
  const [leaderboard] = useState(mockLeaderboard);
  const [dailyQuests, setDailyQuests] = useState(mockDailyQuests);
  const [userHistory, setUserHistory] = useState(mockUserHistory);
  const [selectedBot, setSelectedBot] = useState(null);
  const [activeBet, setActiveBet] = useState(null);

  const placeBet = (botId, amount, prediction) => {
    const bot = bots.find(b => b.id === botId);
    if (!bot || user.totalPoints < amount) {
      return { success: false, message: 'Insufficient points or invalid bot' };
    }

    const bet = {
      id: Date.now(),
      botId,
      botName: bot.name,
      amount,
      prediction,
      timestamp: new Date().toISOString(),
      status: 'pending',
    };

    setActiveBet(bet);
    setUser(prev => ({
      ...prev,
      totalPoints: prev.totalPoints - amount,
    }));

    // Simulate result after 5 seconds
    setTimeout(() => {
      resolveBet(bet);
    }, 5000);

    return { success: true, message: 'Bet placed successfully' };
  };

  const resolveBet = (bet) => {
    // Simulate win/loss based on bot accuracy
    const bot = bots.find(b => b.id === bet.botId);
    const winChance = bot.accuracy / 100;
    const isWin = Math.random() < winChance;

    const result = isWin ? 'win' : 'loss';
    const multiplier = bot.riskLevel === 'high' ? 1.5 : bot.riskLevel === 'medium' ? 1.3 : 1.2;
    const reward = isWin ? Math.round(bet.amount * multiplier) : 0;

    const completedBet = {
      ...bet,
      result,
      reward,
      status: 'completed',
    };

    setUserHistory(prev => [completedBet, ...prev]);
    setActiveBet(completedBet);

    if (isWin) {
      setUser(prev => ({
        ...prev,
        totalPoints: prev.totalPoints + reward,
        stats: {
          ...prev.stats,
          totalGames: prev.stats.totalGames + 1,
          wins: prev.stats.wins + 1,
          winRate: ((prev.stats.wins + 1) / (prev.stats.totalGames + 1)) * 100,
          totalEarnings: prev.stats.totalEarnings + reward,
          currentStreak: prev.stats.currentStreak + 1,
          bestStreak: Math.max(prev.stats.bestStreak, prev.stats.currentStreak + 1),
        },
      }));

      // Update daily quests
      setDailyQuests(prev => prev.map(quest => {
        if (quest.id === 1 && quest.progress < quest.target) {
          return { ...quest, progress: quest.progress + 1, completed: quest.progress + 1 >= quest.target };
        }
        if (quest.id === 2 && quest.progress < quest.target) {
          return { ...quest, progress: quest.progress + 1, completed: quest.progress + 1 >= quest.target };
        }
        return quest;
      }));
    } else {
      setUser(prev => ({
        ...prev,
        stats: {
          ...prev.stats,
          totalGames: prev.stats.totalGames + 1,
          losses: prev.stats.losses + 1,
          winRate: (prev.stats.wins / (prev.stats.totalGames + 1)) * 100,
          currentStreak: 0,
        },
      }));
    }
  };

  const completeQuest = (questId) => {
    const quest = dailyQuests.find(q => q.id === questId);
    if (quest && quest.completed) {
      setUser(prev => ({
        ...prev,
        totalPoints: prev.totalPoints + quest.reward,
      }));
      setDailyQuests(prev => prev.filter(q => q.id !== questId));
    }
  };

  const value = {
    user,
    bots,
    leaderboard,
    dailyQuests,
    userHistory,
    selectedBot,
    activeBet,
    setSelectedBot,
    placeBet,
    completeQuest,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
