import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const PerformanceBarChart = ({ bots }) => {
  const topBots = [...bots].sort((a, b) => b.accuracy - a.accuracy).slice(0, 6);

  const data = {
    labels: topBots.map(bot => bot.name),
    datasets: [
      {
        label: 'Accuracy (%)',
        data: topBots.map(bot => bot.accuracy),
        backgroundColor: topBots.map(bot => {
          if (bot.accuracy >= 90) return 'rgba(16, 185, 129, 0.8)';
          if (bot.accuracy >= 80) return 'rgba(245, 158, 11, 0.8)';
          return 'rgba(239, 68, 68, 0.8)';
        }),
        borderColor: topBots.map(bot => {
          if (bot.accuracy >= 90) return 'rgb(16, 185, 129)';
          if (bot.accuracy >= 80) return 'rgb(245, 158, 11)';
          return 'rgb(239, 68, 68)';
        }),
        borderWidth: 2,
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
        text: 'Top Bot Performance Comparison',
        font: {
          size: 16,
          weight: 'bold',
        },
      },
      tooltip: {
        callbacks: {
          afterLabel: function(context) {
            const bot = topBots[context.dataIndex];
            return [
              `Win Rate: ${(bot.winRate * 100).toFixed(1)}%`,
              `5min Return: ${bot.fiveMinReturn}%`,
              `Total Trades: ${bot.totalTrades}`,
            ];
          },
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 100,
        ticks: {
          callback: function(value) {
            return value + '%';
          },
        },
      },
    },
  };

  return (
    <div className="card">
      <div className="h-80">
        <Bar data={data} options={options} />
      </div>
      <div className="mt-4 flex justify-center space-x-4 text-sm">
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-green-500 rounded"></div>
          <span className="text-gray-600 dark:text-gray-400">≥90% accuracy</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-yellow-500 rounded"></div>
          <span className="text-gray-600 dark:text-gray-400">80-90% accuracy</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-red-500 rounded"></div>
          <span className="text-gray-600 dark:text-gray-400">&lt;80% accuracy</span>
        </div>
      </div>
    </div>
  );
};

export default PerformanceBarChart;
