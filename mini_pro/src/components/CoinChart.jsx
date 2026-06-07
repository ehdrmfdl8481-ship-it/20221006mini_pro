import React, { useContext } from 'react';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Filler } from 'chart.js';
import { Line } from 'react-chartjs-2';
import { ThemeContext } from '../context/ThemeContext';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Filler);

const CoinChart = ({ coin }) => {
  const { isDark } = useContext(ThemeContext);
  const sparklineData = coin.sparkline_in_7d?.price || [];
  const isPositive = coin.price_change_percentage_24h >= 0;
  
  const data = {
    labels: sparklineData.map((_, i) => i),
    datasets: [{
      label: 'Price',
      data: sparklineData,
      borderColor: isPositive ? '#27ae60' : '#e74c3c',
      backgroundColor: isPositive ? 'rgba(39, 174, 96, 0.2)' : 'rgba(231, 76, 60, 0.2)',
      borderWidth: 2,
      pointRadius: 0,
      fill: true,
      tension: 0.1
    }]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      x: { display: false },
      y: { display: true, grid: { color: isDark ? '#333' : '#eee' }, ticks: { color: isDark ? '#ccc' : '#666' } }
    }
  };

  return (
    <div className="chart-container" style={{ padding: '20px' }}>
      <h3 style={{ textAlign: 'center', marginBottom: '15px' }}>{coin.name} 최근 7일 가격 변동</h3>
      <div className="chart-wrapper" style={{ height: '300px', width: '100%', position: 'relative' }}>
        {sparklineData.length > 0 ? <Line data={data} options={options} /> : <p style={{ textAlign: 'center', marginTop: '100px' }}>데이터 없음</p>}
      </div>
    </div>
  );
};
export default CoinChart;