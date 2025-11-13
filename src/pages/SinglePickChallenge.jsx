import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import PredictionChart from '../components/charts/PredictionChart';
import { generatePredictionData, calculateMatchRate } from '../data/mockMarketData';

const SinglePickChallenge = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { bots, user, selectedBot, setSelectedBot, placeBet, activeBet } = useApp();

  const [amount, setAmount] = useState(1000);
  const [prediction, setPrediction] = useState('up');
  const [showResult, setShowResult] = useState(false);
  const [timer, setTimer] = useState(null);
  const [predictionData, setPredictionData] = useState([]);
  const [matchRate, setMatchRate] = useState(0);

  // Select bot from URL parameter
  useEffect(() => {
    const botId = searchParams.get('bot');
    if (botId) {
      const bot = bots.find(b => b.id === parseInt(botId));
      if (bot) {
        setSelectedBot(bot);
        // Generate prediction data for this bot
        const data = generatePredictionData(30);
        setPredictionData(data);
        setMatchRate(calculateMatchRate(data));
      }
    }
  }, [searchParams, bots, setSelectedBot]);

  // Handle active bet timer
  useEffect(() => {
    if (activeBet && activeBet.status === 'pending') {
      setTimer(5);
      const interval = setInterval(() => {
        setTimer(prev => {
          if (prev <= 1) {
            clearInterval(interval);
            setShowResult(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(interval);
    }
  }, [activeBet]);

  const handlePlaceBet = () => {
    if (!selectedBot) return;

    if (amount > user.totalPoints) {
      alert('Insufficient points!');
      return;
    }

    if (amount < 100) {
      alert('Minimum bet is 100 points');
      return;
    }

    const result = placeBet(selectedBot.id, amount, prediction);
    if (result.success) {
      setShowResult(false);
    } else {
      alert(result.message);
    }
  };

  const handleSelectBot = (bot) => {
    setSelectedBot(bot);
    const data = generatePredictionData(30);
    setPredictionData(data);
    setMatchRate(calculateMatchRate(data));
  };

  if (!selectedBot) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-8">Single Pick Challenge 🎯</h1>

        <div className="card mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">How to Play</h2>
          <div className="space-y-3 text-gray-600 dark:text-gray-400">
            <p>1. Select an AI bot from the list below</p>
            <p>2. Choose your bet amount and predict market direction (UP or DOWN)</p>
            <p>3. Wait 5 seconds for the market to move</p>
            <p>4. Win rewards based on the bot's accuracy and your bet!</p>
          </div>
        </div>

        <div className="card">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Choose Your Bot</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {bots.map(bot => (
              <div
                key={bot.id}
                onClick={() => handleSelectBot(bot)}
                className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 cursor-pointer hover:shadow-lg transition-all hover:-translate-y-1 border-2 border-transparent hover:border-primary-500"
              >
                <div className="flex items-center space-x-3 mb-3">
                  <span className="text-3xl">{bot.avatar}</span>
                  <div>
                    <h3 className="font-bold text-gray-900 dark:text-gray-100">{bot.name}</h3>
                    <div className="text-sm text-gray-500 dark:text-gray-400">{bot.riskLevel} risk</div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <div className="text-gray-500 dark:text-gray-400">Accuracy</div>
                    <div className="font-bold text-primary-600">{bot.accuracy}%</div>
                  </div>
                  <div>
                    <div className="text-gray-500 dark:text-gray-400">Return</div>
                    <div className="font-bold text-green-600">+{bot.fiveMinReturn}%</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <button
        onClick={() => setSelectedBot(null)}
        className="mb-4 text-primary-600 hover:text-primary-700 flex items-center space-x-2"
      >
        <span>←</span>
        <span>Choose different bot</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-6">
            Single Pick Challenge 🎯
          </h1>

          {predictionData.length > 0 && (
            <div className="mb-6">
              <PredictionChart predictionData={predictionData} matchRate={matchRate} />
            </div>
          )}

          {activeBet && activeBet.status === 'pending' && (
            <div className="card bg-gradient-to-br from-blue-500 to-purple-600 text-white text-center">
              <div className="text-6xl mb-4">{timer}</div>
              <div className="text-2xl font-bold mb-2">Waiting for result...</div>
              <div className="text-lg opacity-90">
                Predicted: {activeBet.prediction.toUpperCase()} | Bet: {activeBet.amount} points
              </div>
            </div>
          )}

          {showResult && activeBet && activeBet.status === 'completed' && (
            <div className={`card text-center ${
              activeBet.result === 'win'
                ? 'bg-gradient-to-br from-green-500 to-emerald-600'
                : 'bg-gradient-to-br from-red-500 to-rose-600'
            } text-white`}>
              <div className="text-6xl mb-4">
                {activeBet.result === 'win' ? '🎉' : '😢'}
              </div>
              <div className="text-3xl font-bold mb-4">
                {activeBet.result === 'win' ? 'You Won!' : 'You Lost'}
              </div>
              <div className="text-xl mb-2">
                {activeBet.result === 'win'
                  ? `+${activeBet.reward} points`
                  : `Lost ${activeBet.amount} points`
                }
              </div>
              <button
                onClick={() => {
                  setShowResult(false);
                  const data = generatePredictionData(30);
                  setPredictionData(data);
                  setMatchRate(calculateMatchRate(data));
                }}
                className="mt-4 bg-white text-gray-900 px-6 py-3 rounded-lg font-bold hover:bg-gray-100 transition"
              >
                Play Again
              </button>
            </div>
          )}
        </div>

        <div>
          <div className="card mb-6">
            <div className="flex items-center space-x-3 mb-4">
              <span className="text-4xl">{selectedBot.avatar}</span>
              <div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">{selectedBot.name}</h2>
                <div className="text-sm text-gray-500 dark:text-gray-400">{selectedBot.riskLevel} risk</div>
              </div>
            </div>

            <div className="space-y-3 mb-6">
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Accuracy</span>
                <span className="font-bold text-primary-600">{selectedBot.accuracy}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">5min Return</span>
                <span className="font-bold text-green-600">+{selectedBot.fiveMinReturn}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Win Rate</span>
                <span className="font-bold text-gray-900 dark:text-gray-100">
                  {(selectedBot.winRate * 100).toFixed(1)}%
                </span>
              </div>
            </div>

            <div className="text-sm text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-gray-700 rounded p-3">
              {selectedBot.strategy}
            </div>
          </div>

          {!activeBet && (
            <div className="card">
              <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-4">Place Your Bet</h3>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Bet Amount
                </label>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(parseInt(e.target.value) || 0)}
                  min="100"
                  max={user.totalPoints}
                  step="100"
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                />
                <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  Available: {user.totalPoints.toLocaleString()} points
                </div>
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Prediction
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setPrediction('up')}
                    className={`py-3 rounded-lg font-semibold transition ${
                      prediction === 'up'
                        ? 'bg-green-600 text-white'
                        : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                    }`}
                  >
                    📈 UP
                  </button>
                  <button
                    onClick={() => setPrediction('down')}
                    className={`py-3 rounded-lg font-semibold transition ${
                      prediction === 'down'
                        ? 'bg-red-600 text-white'
                        : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                    }`}
                  >
                    📉 DOWN
                  </button>
                </div>
              </div>

              <div className="mb-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg p-3">
                <div className="text-sm text-blue-900 dark:text-blue-300">
                  <div className="flex justify-between mb-1">
                    <span>Potential Win:</span>
                    <span className="font-bold">
                      +{Math.round(amount * (selectedBot.riskLevel === 'high' ? 1.5 : selectedBot.riskLevel === 'medium' ? 1.3 : 1.2))} points
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Multiplier:</span>
                    <span className="font-bold">
                      {selectedBot.riskLevel === 'high' ? '1.5x' : selectedBot.riskLevel === 'medium' ? '1.3x' : '1.2x'}
                    </span>
                  </div>
                </div>
              </div>

              <button
                onClick={handlePlaceBet}
                disabled={amount < 100 || amount > user.totalPoints}
                className="w-full btn-primary py-3 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Place Bet
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SinglePickChallenge;
