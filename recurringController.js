const Recurring = require('../models/Recurring');
const Expense = require('../models/Expense');
const dayjs = require('dayjs');

exports.createRecurring = async (req, res) => {
  const { amount, category, schedule, currency, nextRun, note } = req.body;
  if (!amount || !schedule) return res.status(400).json({ message: 'Missing fields' });
  const r = await Recurring.create({ user: req.userId, amount, category, schedule, currency, nextRun, note });
  res.status(201).json({ recurring: r });
};

exports.listRecurring = async (req, res) => {
  const list = await Recurring.find({ user: req.userId });
  res.json({ list });
};

// Very simple runner: create an expense for recurring items whose nextRun <= now, and bump nextRun
exports.runDue = async (req, res) => {
  const now = new Date();
  const due = await Recurring.find({ user: req.userId, nextRun: { $lte: now } });
  const created = [];
  for (const r of due) {
    const exp = await Expense.create({
      user: req.userId,
      amount: r.amount,
      currency: r.currency,
      category: r.category,
      date: r.nextRun || new Date(),
      note: `Recurring: ${r._id}`
    });
    // bump nextRun
    let next = dayjs(r.nextRun || new Date());
    if (r.schedule === 'daily') next = next.add(1, 'day');
    if (r.schedule === 'weekly') next = next.add(1, 'week');
    if (r.schedule === 'monthly') next = next.add(1, 'month');
    if (r.schedule === 'yearly') next = next.add(1, 'year');
    r.nextRun = next.toDate();
    await r.save();
    created.push(exp);
  }
  res.json({ created });
};