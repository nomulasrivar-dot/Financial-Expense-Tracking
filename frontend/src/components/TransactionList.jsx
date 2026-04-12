import React from 'react';

export default function TransactionList({ transactions, onDelete }) {
  if (!transactions.length) {
    return <p style={{ color: '#64748b', textAlign: 'center', margin: '20px 0' }}>No transactions recorded yet.</p>;
  }

  return (
    <div style={{ marginTop: '16px' }}>
      <h3 style={{ fontSize: '16px', color: '#1e293b', marginBottom: '8px' }}>Recent Activity</h3>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
        <thead>
          <tr style={{ background: '#f1f5f9', textAlign: 'left' }}>
            <th style={{ padding: '8px' }}>Date</th>
            <th style={{ padding: '8px' }}>Title</th>
            <th style={{ padding: '8px' }}>Category</th>
            <th style={{ padding: '8px' }}>Type</th>
            <th style={{ padding: '8px' }}>Amount</th>
            <th style={{ padding: '8px' }}>Action</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map(t => (
            <tr key={t._id} style={{ borderBottom: '1px solid #e2e8f0' }}>
              <td style={{ padding: '8px' }}>{new Date(t.date).toLocaleDateString()}</td>
              <td style={{ padding: '8px', fontWeight: '500' }}>{t.title}</td>
              <td style={{ padding: '8px' }}>{t.category}</td>
              <td style={{ padding: '8px', color: t.type === 'income' ? '#16a34a' : '#dc2626' }}>{t.type.toUpperCase()}</td>
              <td style={{ padding: '8px', fontWeight: '600' }}>{t.type === 'income' ? '+' : '-'}₹{t.amount.toFixed(2)}</td>
              <td style={{ padding: '8px' }}>
                <button onClick={() => onDelete(t._id)} style={{ color: '#ef4444', background: 'none', border: 'none', cursor: 'pointer' }}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
