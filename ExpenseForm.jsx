import React, { useEffect, useState } from 'react';
import { api } from '../api';
import { useNavigate, useParams } from 'react-router-dom';

export default function ExpenseForm() {
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState(new Date().toISOString().slice(0,10));
  const [category, setCategory] = useState('uncategorized');
  const [note, setNote] = useState('');
  const [err, setErr] = useState('');
  const nav = useNavigate();
  const params = useParams();

  useEffect(() => {
    if (params.id) {
      (async () => {
        try {
          const res = await api.getExpenses(); // fetch then find
          const e = res.expenses.find(x => x._id === params.id);
          if (e) {
            setAmount(e.amount); setDate(new Date(e.date).toISOString().slice(0,10));
            setCategory(e.category); setNote(e.note);
          }
        } catch (e) {}
      })();
    }
  }, [params.id]);

  const submit = async (ev) => {
    ev.preventDefault(); setErr('');
    try {
      const payload = { amount: parseFloat(amount), date, category, note };
      if (params.id) {
        await api.updateExpense(params.id, payload);
      } else {
        await api.createExpense(payload);
      }
      nav('/expenses');
    } catch (e) {
      setErr(e.message || 'Error');
    }
  };

  return (
    <div className="container">
      <h3>{params.id ? 'Edit' : 'Add'} Expense</h3>
      {err && <div style={{ color: 'red' }}>{err}</div>}
      <form onSubmit={submit}>
        <div>
          <label>Amount</label><br />
          <input value={amount} onChange={e => setAmount(e.target.value)} />
        </div>
        <div>
          <label>Date</label><br />
          <input type="date" value={date} onChange={e => setDate(e.target.value)} />
        </div>
        <div>
          <label>Category</label><br />
          <input value={category} onChange={e => setCategory(e.target.value)} />
        </div>
        <div>
          <label>Note</label><br />
          <textarea value={note} onChange={e => setNote(e.target.value)} />
        </div>
        <button style={{ marginTop: 10 }} type="submit">Save</button>
      </form>
    </div>
  );
}