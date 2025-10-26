import React, { useEffect, useState } from 'react';
import { api } from '../api';
import { Link } from 'react-router-dom';

export default function Expenses() {
  const [expenses, setExpenses] = useState([]);
  const [page, setPage] = useState(1);

  useEffect(() => { load(); }, [page]);

  const load = async () => {
    try {
      const res = await api.getExpenses(`page=${page}&limit=50`);
      setExpenses(res.expenses);
    } catch (e) {
      console.error(e);
    }
  };

  const remove = async (id) => {
    if (!confirm('Delete this expense?')) return;
    await api.deleteExpense(id);
    load();
  };

  return (
    <div className="container">
      <h3>Expenses</h3>
      <Link to="/expenses/new"><button>Add Expense</button></Link>
      <div style={{ marginTop: 12 }}>
        {expenses.map(e => (
          <div key={e._id} className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <div>{new Date(e.date).toLocaleDateString()} — {e.category} — {e.amount}</div>
              <div>
                <Link to={`/expenses/${e._id}/edit`}><button>Edit</button></Link>
                <button onClick={() => remove(e._id)} style={{ marginLeft: 8 }}>Delete</button>
              </div>
            </div>
            <div style={{ marginTop: 6 }}>{e.note}</div>
          </div>
        ))}
      </div>
    </div>
  );
}