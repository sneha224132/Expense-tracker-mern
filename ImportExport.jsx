import React, { useState } from 'react';
import { api } from '../api';

export default function ImportExport() {
  const [file, setFile] = useState(null);
  const [msg, setMsg] = useState('');

  const upload = async (e) => {
    e.preventDefault();
    const fd = new FormData();
    fd.append('file', file);
    try {
      const res = await api.importCSV(fd);
      setMsg(`Imported ${res.imported} rows`);
    } catch (e) {
      setMsg(e.message || 'Import failed');
    }
  };

  const download = async () => {
    try {
      const res = await fetch((import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000') + '/api/import/csv', {
        headers: { 'Authorization': 'Bearer ' + localStorage.getItem('token') }
      });
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url; a.download = 'expenses.csv'; a.click();
      window.URL.revokeObjectURL(url);
    } catch (e) {
      setMsg('Export failed');
    }
  };

  return (
    <div className="container">
      <h3>Import / Export</h3>
      <div className="card">
        <form onSubmit={upload}>
          <input type="file" accept=".csv" onChange={e => setFile(e.target.files[0])} />
          <button type="submit" style={{ marginTop: 8 }}>Upload CSV</button>
        </form>
        <button onClick={download} style={{ marginTop: 8 }}>Download all expenses (CSV)</button>
        {msg && <div style={{ marginTop: 8 }}>{msg}</div>}
      </div>
    </div>
  );
}