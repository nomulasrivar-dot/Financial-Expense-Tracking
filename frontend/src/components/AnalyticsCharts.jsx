import React from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title } from 'chart.js';
import { Doughnut, Bar } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title);

export default function AnalyticsCharts({ analytics }) {
  if (!analytics || !analytics.categoryStats) return null;

  const doughnutData = {
    labels: analytics.categoryStats.map(c => c._id),
    datasets: [{
      data: analytics.categoryStats.map(c => c.total),
      backgroundColor: ['#ef4444', '#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899', '#06b6d4'],
      borderWidth: 1
    }]
  };

  const monthNames = ['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const barData = {
    labels: analytics.monthlyStats.map(m => monthNames[m._id]),
    datasets: [
      { label: 'Income', data: analytics.monthlyStats.map(m => m.totalIncome), backgroundColor: '#10b981' },
      { label: 'Expense', data: analytics.monthlyStats.map(m => m.totalExpense), backgroundColor: '#ef4444' }
    ]
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', marginTop: '20px' }}>
      <div style={{ background: '#fff', padding: '16px', borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
        <h4 style={{ margin: '0 0 10px 0', color: '#1e293b' }}>Expense by Category</h4>
        <div style={{ maxHeight: '240px', display: 'flex', justifyContent: 'center' }}>
          <Doughnut data={doughnutData} options={{ maintainAspectRatio: false }} />
        </div>
      </div>
      <div style={{ background: '#fff', padding: '16px', borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
        <h4 style={{ margin: '0 0 10px 0', color: '#1e293b' }}>Monthly Cash Flow</h4>
        <div style={{ maxHeight: '240px' }}>
          <Bar data={barData} options={{ maintainAspectRatio: false }} />
        </div>
      </div>
    </div>
  );
}
