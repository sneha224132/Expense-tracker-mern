import React, { useEffect, useState } from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import { api } from './api';

export default function App() {
  const [user, setUser] = useState(null);
  const nav = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      api.me().then(res => setUser(res.user)).catch(() => {
        localStorage.removeItem('token');
        setUser(null);
      });
    }
  }, []);

  return (
    <div style={{ maxWidth: 1000, margin: '0 auto', padding: 20 }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20 }}>
        <h2><Link to="/">Expense Tracker</Link></h2>
        <nav>
          <Link to="/" style={{ marginRight: 10 }}>Dashboard</Link>
          <Link to="/expenses" style={{ marginRight: 10 }}>Expenses</Link>
          <Link to="/budgets" style={{ marginRight: 10 }}>Budgets</Link>
          <Link to="/import" style={{ marginRight: 10 }}>Import/Export</Link>
          <Link to="/settings" style={{ marginRight: 10 }}>Settings</Link>
          {!user ? (
            <>
              <Link to="/login" style={{ marginLeft: 10 }}>Login</Link>
              <Link to="/register" style={{ marginLeft: 10 }}>Register</Link>
            </>
          ) : (
            <>
              <span style={{ marginLeft: 10 }}>{user.name}</span>
              <button style={{ marginLeft: 10 }} onClick={() => { localStorage.removeItem('token'); nav('/'); window.location.reload(); }}>Logout</button>
            </>
          )}
        </nav>
      </header>

      <main>
        <Outlet />
      </main>
    </div>
  );
}