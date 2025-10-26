const csv = require('csv-parser');
const fs = require('fs');
const Expense = require('../models/Expense');
const { Parser } = require('json2csv');

exports.importCSV = async (req, res) => {
  if (!req.file) return res.status(400).json({ message: 'No file uploaded' });
  const results = [];
  const stream = fs.createReadStream(req.file.path).pipe(csv());
  for await (const row of stream) {
    // Expect columns: date,amount,category,note,currency
    const date = new Date(row.date);
    const amount = parseFloat(row.amount);
    if (isNaN(amount) || !date) continue;
    results.push({
      user: req.userId,
      amount,
      currency: row.currency || 'USD',
      category: row.category || 'uncategorized',
      date,
      note: row.note || ''
    });
  }
  if (results.length) await Expense.insertMany(results);
  fs.unlinkSync(req.file.path);
  res.json({ imported: results.length });
};

exports.exportCSV = async (req, res) => {
  const expenses = await Expense.find({ user: req.userId }).lean();
  const fields = ['date','amount','currency','category','note','createdAt'];
  const data = expenses.map(e => ({
    date: e.date.toISOString(),
    amount: e.amount,
    currency: e.currency,
    category: e.category,
    note: e.note,
    createdAt: e.createdAt.toISOString()
  }));
  const parser = new Parser({ fields });
  const csvData = parser.parse(data);
  res.header('Content-Type', 'text/csv');
  res.attachment('expenses.csv');
  res.send(csvData);
};