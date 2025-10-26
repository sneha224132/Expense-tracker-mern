const Expense = require('../models/Expense');
const dayjs = require('dayjs');

exports.createExpense = async (req, res) => {
  const { amount, currency, category, date, note, recurringId } = req.body;
  if (!amount || !date) return res.status(400).json({ message: 'Missing amount or date' });
  const expense = await Expense.create({
    user: req.userId,
    amount,
    currency,
    category,
    date,
    note,
    recurringId: recurringId || null
  });
  res.status(201).json({ expense });
};

exports.getExpenses = async (req, res) => {
  const { page = 1, limit = 20, startDate, endDate, category } = req.query;
  const skip = (page - 1) * limit;
  const filter = { user: req.userId };
  if (startDate || endDate) {
    filter.date = {};
    if (startDate) filter.date.$gte = dayjs(startDate).startOf('day').toDate();
    if (endDate) filter.date.$lte = dayjs(endDate).endOf('day').toDate();
  }
  if (category) filter.category = category;
  const total = await Expense.countDocuments(filter);
  const expenses = await Expense.find(filter).sort({ date: -1 }).skip(Number(skip)).limit(Number(limit));
  res.json({ expenses, total, page: Number(page), pages: Math.ceil(total / limit) });
};

exports.getExpense = async (req, res) => {
  const expense = await Expense.findOne({ _id: req.params.id, user: req.userId });
  if (!expense) return res.status(404).json({ message: 'Expense not found' });
  res.json({ expense });
};

exports.updateExpense = async (req, res) => {
  const expense = await Expense.findOneAndUpdate({ _id: req.params.id, user: req.userId }, req.body, { new: true });
  if (!expense) return res.status(404).json({ message: 'Expense not found' });
  res.json({ expense });
};

exports.deleteExpense = async (req, res) => {
  const expense = await Expense.findOneAndDelete({ _id: req.params.id, user: req.userId });
  if (!expense) return res.status(404).json({ message: 'Expense not found' });
  res.json({ message: 'Deleted' });
};