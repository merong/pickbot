import { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';

const Tournament = () => {
  const { bots } = useApp();
  const [bracket, setBracket] = useState([]);
  const [currentRound, setCurrentRound] = useState(0);
  const [winner, setWinner] = useState(null);

  useEffect(() => {
    // Initialize tournament bracket
    const shuffled = [...bots].sort(() => Math.random() - 0.5).slice(0, 8);
    const initialBracket = [shuffled];
    setBracket(initialBracket);
  }, [bots]);

  const simulateMatch = (bot1, bot2) => {
    // Simulate match based on accuracy and random factor
    const score1 = bot1.accuracy * (0.8 + Math.random() * 0.4);
    const score2 = bot2.accuracy * (0.8 + Math.random() * 0.4);
    return score1 > score2 ? bot1 : bot2;
  };

  const advanceRound = () => {
    const currentMatches = bracket[currentRound];
    if (currentMatches.length === 1) {
      setWinner(currentMatches[0]);
      return;
    }

    const winners = [];
    for (let i = 0; i < currentMatches.length; i += 2) {
      const winner = simulateMatch(currentMatches[i], currentMatches[i + 1]);
      winners.push(winner);
    }

    setBracket([...bracket, winners]);
    setCurrentRound(currentRound + 1);
  };

  const resetTournament = () => {
    const shuffled = [...bots].sort(() => Math.random() - 0.5).slice(0, 8);
    setBracket([shuffled]);
    setCurrentRound(0);
    setWinner(null);
  };

  const getRoundName = (roundIndex, totalBots) => {
    const remaining = totalBots / Math.pow(2, roundIndex);
    if (remaining === 8) return 'Quarter Finals';
    if (remaining === 4) return 'Semi Finals';
    if (remaining === 2) return 'Finals';
    return 'Champion';
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-2">Bot Tournament 🏆</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Watch AI bots compete in an elimination-style tournament
        </p>
      </div>

      {bracket.length === 0 ? (
        <div className="card text-center py-12">
          <div className="text-6xl mb-4">🏆</div>
          <p className="text-xl text-gray-600 dark:text-gray-400">Loading tournament...</p>
        </div>
      ) : winner ? (
        <div className="card text-center">
          <div className="text-8xl mb-6">🎉</div>
          <h2 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">Tournament Winner!</h2>
          <div className="flex items-center justify-center space-x-4 mb-6">
            <span className="text-6xl">{winner.avatar}</span>
            <div className="text-left">
              <div className="text-3xl font-bold text-primary-600">{winner.name}</div>
              <div className="text-lg text-gray-600 dark:text-gray-400">
                Accuracy: {winner.accuracy}% | Win Rate: {(winner.winRate * 100).toFixed(1)}%
              </div>
            </div>
          </div>
          <button onClick={resetTournament} className="btn-primary text-lg px-8 py-3">
            Start New Tournament
          </button>
        </div>
      ) : (
        <>
          <div className="card mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                  {getRoundName(currentRound, bracket[0].length)}
                </h2>
                <p className="text-gray-600 dark:text-gray-400">
                  Round {currentRound + 1} of {Math.log2(bracket[0].length)}
                </p>
              </div>
              <button
                onClick={advanceRound}
                className="btn-primary"
              >
                Simulate Next Round
              </button>
            </div>
          </div>

          <div className="space-y-8">
            {bracket.map((round, roundIndex) => (
              <div key={roundIndex}>
                <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                  {getRoundName(roundIndex, bracket[0].length)}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {round.map((bot, index) => {
                    if (index % 2 === 0) {
                      const opponent = round[index + 1];
                      return (
                        <div key={bot.id} className="card bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-700">
                          <div className="text-center mb-2 text-sm font-semibold text-gray-600 dark:text-gray-400">
                            Match {Math.floor(index / 2) + 1}
                          </div>

                          <div className="space-y-3">
                            <div className="flex items-center space-x-3 bg-white dark:bg-gray-600 rounded-lg p-3">
                              <span className="text-3xl">{bot.avatar}</span>
                              <div className="flex-1">
                                <div className="font-bold text-gray-900 dark:text-gray-100 text-sm">
                                  {bot.name}
                                </div>
                                <div className="text-xs text-gray-600 dark:text-gray-400">
                                  {bot.accuracy}% accuracy
                                </div>
                              </div>
                            </div>

                            <div className="text-center text-xl font-bold text-gray-400">VS</div>

                            {opponent && (
                              <div className="flex items-center space-x-3 bg-white dark:bg-gray-600 rounded-lg p-3">
                                <span className="text-3xl">{opponent.avatar}</span>
                                <div className="flex-1">
                                  <div className="font-bold text-gray-900 dark:text-gray-100 text-sm">
                                    {opponent.name}
                                  </div>
                                  <div className="text-xs text-gray-600 dark:text-gray-400">
                                    {opponent.accuracy}% accuracy
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    }
                    return null;
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 card bg-blue-50 dark:bg-blue-900/20">
            <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-2">How It Works</h3>
            <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
              <li>• Bots compete based on their accuracy and performance metrics</li>
              <li>• Each match is simulated with a random factor for excitement</li>
              <li>• Winners advance to the next round until a champion is crowned</li>
              <li>• Click "Simulate Next Round" to see the results</li>
            </ul>
          </div>
        </>
      )}
    </div>
  );
};

export default Tournament;
