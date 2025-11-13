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

const PredictionChart = ({ predictionData, matchRate }) => {
  const labels = predictionData.map((_, index) => `${index}m`);

  const data = {
    labels,
    datasets: [
      {
        label: 'Prediction',
        data: predictionData.map(d => d.predicted),
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        borderDash: [5, 5],
        tension: 0.4,
        pointRadius: 2,
        pointHoverRadius: 6,
      },
      {
        label: 'Actual',
        data: predictionData.map(d => d.actual),
        borderColor: 'rgb(239, 68, 68)',
        backgroundColor: 'rgba(239, 68, 68, 0.1)',
        tension: 0.4,
        pointRadius: 2,
        pointHoverRadius: 6,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'Prediction vs Actual Market Data',
        font: {
          size: 16,
          weight: 'bold',
        },
      },
      tooltip: {
        mode: 'index',
        intersect: false,
        callbacks: {
          label: function(context) {
            let label = context.dataset.label || '';
            if (label) {
              label += ': ';
            }
            label += '$' + context.parsed.y.toLocaleString();
            return label;
          },
          afterLabel: function(context) {
            if (context.datasetIndex === 0) {
              const actual = predictionData[context.dataIndex].actual;
              const predicted = predictionData[context.dataIndex].predicted;
              const diff = ((predicted - actual) / actual * 100).toFixed(2);
              return `Difference: ${diff}%`;
            }
            return '';
          },
        },
      },
    },
    scales: {
      y: {
        beginAtZero: false,
        ticks: {
          callback: function(value) {
            return '$' + value.toLocaleString();
          },
        },
      },
    },
    interaction: {
      mode: 'nearest',
      axis: 'x',
      intersect: false,
    },
  };

  return (
    <div className="card">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">Prediction Analysis</h3>
        <div className="flex items-center space-x-2 bg-green-100 dark:bg-green-900/30 px-3 py-1 rounded-lg">
          <span className="text-sm font-semibold text-green-700 dark:text-green-300">
            Match Rate: {matchRate.toFixed(1)}%
          </span>
        </div>
      </div>
      <div className="h-80">
        <Line data={data} options={options} />
      </div>
      <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
        <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded">
          <div className="text-blue-600 dark:text-blue-400 font-medium">Predicted</div>
          <div className="text-2xl font-bold text-blue-700 dark:text-blue-300">
            ${predictionData[predictionData.length - 1]?.predicted.toLocaleString()}
          </div>
        </div>
        <div className="bg-red-50 dark:bg-red-900/20 p-3 rounded">
          <div className="text-red-600 dark:text-red-400 font-medium">Actual</div>
          <div className="text-2xl font-bold text-red-700 dark:text-red-300">
            ${predictionData[predictionData.length - 1]?.actual.toLocaleString()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PredictionChart;
