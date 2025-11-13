import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const RewardHistoryChart = ({ history }) => {
  // Calculate cumulative points over time
  const sortedHistory = [...history].sort((a, b) =>
    new Date(a.timestamp) - new Date(b.timestamp)
  );

  let cumulative = 10000; // Starting points
  const cumulativeData = sortedHistory.map(item => {
    if (item.result === 'win') {
      cumulative += item.reward;
    }
    return cumulative;
  });

  const labels = sortedHistory.map((item, index) => `Game ${index + 1}`);

  const data = {
    labels,
    datasets: [
      {
        label: 'Total Points',
        data: cumulativeData,
        borderColor: 'rgb(16, 185, 129)',
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        tension: 0.4,
        fill: true,
        pointRadius: 4,
        pointHoverRadius: 8,
        pointBackgroundColor: sortedHistory.map(item =>
          item.result === 'win' ? 'rgb(16, 185, 129)' : 'rgb(239, 68, 68)'
        ),
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: true,
        text: 'Reward History',
        font: {
          size: 16,
          weight: 'bold',
        },
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            return 'Total: ' + context.parsed.y.toLocaleString() + ' points';
          },
          afterLabel: function(context) {
            const game = sortedHistory[context.dataIndex];
            return [
              `Bot: ${game.botName}`,
              `Result: ${game.result === 'win' ? 'WIN' : 'LOSS'}`,
              `Reward: ${game.reward.toLocaleString()} points`,
            ];
          },
        },
      },
    },
    scales: {
      y: {
        beginAtZero: false,
        ticks: {
          callback: function(value) {
            return value.toLocaleString();
          },
        },
      },
    },
  };

  return (
    <div className="card">
      <div className="h-80">
        <Line data={data} options={options} />
      </div>
      <div className="mt-4 grid grid-cols-3 gap-4 text-sm">
        <div className="bg-green-50 dark:bg-green-900/20 p-3 rounded text-center">
          <div className="text-green-600 dark:text-green-400 font-medium">Total Wins</div>
          <div className="text-2xl font-bold text-green-700 dark:text-green-300">
            {sortedHistory.filter(h => h.result === 'win').length}
          </div>
        </div>
        <div className="bg-red-50 dark:bg-red-900/20 p-3 rounded text-center">
          <div className="text-red-600 dark:text-red-400 font-medium">Total Losses</div>
          <div className="text-2xl font-bold text-red-700 dark:text-red-300">
            {sortedHistory.filter(h => h.result === 'loss').length}
          </div>
        </div>
        <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded text-center">
          <div className="text-blue-600 dark:text-blue-400 font-medium">Total Earned</div>
          <div className="text-2xl font-bold text-blue-700 dark:text-blue-300">
            {sortedHistory.reduce((sum, h) => sum + h.reward, 0).toLocaleString()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RewardHistoryChart;
