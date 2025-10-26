const Budget = require('../models/Budget');

exports.createBudget = async (req, res) => {
  const { category, amount, startDate, endDate } = req.body;
  if (!category || !amount || !startDate || !endDate) return res.status(400).json({ message: 'Missing fields' });
  const budget = await Budget.create({ user: req.userId, category, amount, startDate, endDate });
  res.status(201).json({ budget });
};

exports.getBudgets = async (req, res) => {
  const budgets = await Budget.find({ user: req.userId }).sort({ startDate: -1 });
  res.json({ budgets });
};

exports.updateBudget = async (req, res) => {
  const budget = await Budget.findOneAndUpdate({ _id: req.params.id, user: req.userId }, req.body, { new: true });
  if (!budget) return res.status(404).json({ message: 'Budget not found' });
  res.json({ budget });
};

exports.deleteBudget = async (req, res) => {
  const budget = await Budget.findOneAndDelete({ _id: req.params.id, user: req.userId });
  if (!budget) return res.status(404).json({ message: 'Budget not found' });
  res.json({ message: 'Deleted' });
};