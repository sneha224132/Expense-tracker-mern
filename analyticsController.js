const Expense = require('../models/Expense');
const dayjs = require('dayjs');

exports.monthlySummary = async (req, res) => {
  // month param like 2025-10, default = current month
  const month = req.query.month || dayjs().format('YYYY-MM');
  const start = dayjs(month + '-01').startOf('month').toDate();
  const end = dayjs(start).endOf('month').toDate();

  const match = { user: req.userId, date: { $gte: start, $lte: end } };

  const totalRes = await Expense.aggregate([
    { $match: match },
    { $group: { _id: null, total: { $sum: '$amount' } } }
  ]);

  const byCategory = await Expense.aggregate([
    { $match: match },
    { $group: { _id: '$category', total: { $sum: '$amount' } } },
    { $sort: { total: -1 } }
  ]);

  res.json({
    month,
    total: totalRes[0] ? totalRes[0].total : 0,
    byCategory
  });
};