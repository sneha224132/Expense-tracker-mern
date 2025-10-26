import React, { useEffect, useState } from 'react';
import { api } from '../api';

export default function Budgets() {
  const [budgets, setBudgets] = useState([]);
  const [category, setCategory] = useState('');
  const [amount, setAmount] = useState('');
  const [startDate, setStartDate] = useState(new Date().toISOString().slice(0,10));
  const [endDate, setEndDate] = useState(new Date().toISOString().slice(0,10));

  useEffect(() => { load(); }, []);

  const load = async () => {
    const res = await api.getBudgets();
    setBudgets(res.budgets || []);
  };

  const add = async (e) => {
    e.preventDefault();
    await api.createBudget({ category, amount: parseFloat(amount), startDate, endDate });
    setCategory(''); setAmount('');
    load();
  };

  return (
    <div className="container">
      <h3>Budgets</h3>
      <div className="card">
        <form onSubmit={add}>
          <div><label>Category</label><input value={category} onChange={e => setCategory(e.target.value)} /></div>
          <div><label>Amount</label><input value={amount} onChange={e => setAmount(e.target.value)} /></div>
          <div><label>Start</label><input type="date" value={startDate} onChange={e => setStartDate(e.target.value)} /></div>
          <div><label>End</label><input type="date" value={endDate} onChange={e => setEndDate(e.target.value)} /></div>
          <button style={{ marginTop: 8 }} type="submit">Create Budget</button>
        </form>
      </div>

      <div style={{ marginTop: 12 }}>
        {budgets.map(b => (
          <div key={b._id} className="card">
            <div>{b.category} — {b.amount} ({new Date(b.startDate).toLocaleDateString()} - {new Date(b.endDate).toLocaleDateString()})</div>
          </div>
        ))}
      </div>
    </div>
  );
}