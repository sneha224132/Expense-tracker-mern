import React, { useEffect, useState } from 'react';
import { api } from '../api';
import { Bar } from 'react-chartjs-2';
import { Chart, BarElement, CategoryScale, LinearScale, Tooltip, Legend } from 'chart.js';
import dayjs from 'dayjs';

Chart.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

export default function Dashboard() {
  const [summary, setSummary] = useState(null);
  const [err, setErr] = useState('');

  useEffect(() => {
    (async () => {
      try {
        const month = dayjs().format('YYYY-MM');
        const res = await api.analyticsSummary(month);
        setSummary(res);
      } catch (e) {
        setErr(e.message || 'Failed to load analytics');
      }
    })();
  }, []);

  if (err) return <div className="container">{err}</div>;

  return (
    <div className="container">
      <h3>Dashboard</h3>
      {summary ? (
        <>
          <div className="card">
            <h4>Total this month: {summary.total.toFixed(2)}</h4>
          </div>
          <div className="card">
            <h4>By category</h4>
            <Bar data={{
              labels: summary.byCategory.map(b => b._id),
              datasets: [{ label: 'Amount', data: summary.byCategory.map(b => b.total), backgroundColor: 'rgba(75,192,192,0.6)' }]
            }} />
          </div>
        </>
      ) : (
        <div>Loading...</div>
      )}
    </div>
  );
}