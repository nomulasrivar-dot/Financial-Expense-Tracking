import React, { useState, useEffect, useContext } from 'react';
import API from '../services/api';
import { AuthContext } from '../context/AuthContext';
import TransactionForm from '../components/TransactionForm';
import TransactionList from '../components/TransactionList';
import AnalyticsCharts from '../components/AnalyticsCharts';

export default function Dashboard() {
  const { user, logout } = useContext(AuthContext);
  const [transactions, setTransactions] = useState([]);
  const [analytics, setAnalytics] = useState(null);

  const fetchData = async () => {
    try {
      const [txRes, anRes] = await Promise.all([
        API.get('/transactions'),
        API.get('/analytics')
      ]);
      setTransactions(txRes.data);
      setAnalytics(anRes.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleAdd = async (txData) => {
    await API.post('/transactions', txData);
    fetchData();
  };

  const handleDelete = async (id) => {
    await API.delete(`/transactions/${id}`);
    fetchData();
  };

  const totalIncome = transactions.filter(t => t.type === 'income').reduce((acc, t) => acc + t.amount, 0);
  const totalExpense = transactions.filter(t => t.type === 'expense').reduce((acc, t) => acc + t.amount, 0);
  const netSavings = totalIncome - totalExpense;

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '20px', fontFamily: 'sans-serif' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', borderBottom: '1px solid #e2e8f0', paddingBottom: '10px' }}>
        <div>
          <h1 style={{ margin: 0, fontSize: '24px', color: '#0f172a' }}>Expense Tracker &amp; Analytics</h1>
          <p style={{ margin: '4px 0 0 0', color: '#64748b' }}>Welcome back, {user?.name}</p>
        </div>
        <button onClick={logout} style={{ padding: '8px 16px', background: '#e2e8f0', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Sign Out</button>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '20px' }}>
        <div style={{ background: '#ecfdf5', padding: '16px', borderRadius: '8px', border: '1px solid #a7f3d0' }}>
          <span style={{ fontSize: '13px', color: '#065f46', fontWeight: '500' }}>TOTAL INCOME</span>
          <h2 style={{ margin: '8px 0 0 0', color: '#047857' }}>₹{totalIncome.toFixed(2)}</h2>
        </div>
        <div style={{ background: '#fef2f2', padding: '16px', borderRadius: '8px', border: '1px solid #fecaca' }}>
          <span style={{ fontSize: '13px', color: '#991b1b', fontWeight: '500' }}>TOTAL EXPENSES</span>
          <h2 style={{ margin: '8px 0 0 0', color: '#b91c1c' }}>₹{totalExpense.toFixed(2)}</h2>
        </div>
        <div style={{ background: '#eff6ff', padding: '16px', borderRadius: '8px', border: '1px solid #bfdbfe' }}>
          <span style={{ fontSize: '13px', color: '#1e40af', fontWeight: '500' }}>NET SAVINGS</span>
          <h2 style={{ margin: '8px 0 0 0', color: '#1d4ed8' }}>₹{netSavings.toFixed(2)}</h2>
        </div>
      </div>

      <TransactionForm onAdd={handleAdd} />
      <AnalyticsCharts analytics={analytics} />
      <TransactionList transactions={transactions} onDelete={handleDelete} />
    </div>
  );
}
