const mongoose = require('mongoose');

const ExpenseSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  amount: { type: Number, required: true },
  currency: { type: String, default: 'USD' },
  category: { type: String, default: 'uncategorized', index: true },
  date: { type: Date, required: true, index: true },
  note: { type: String, default: '' },
  recurringId: { type: mongoose.Schema.Types.ObjectId, ref: 'Recurring', default: null }
}, { timestamps: true });

module.exports = mongoose.model('Expense', ExpenseSchema);