const mongoose = require('mongoose');

const RecurringSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  amount: { type: Number, required: true },
  category: { type: String },
  currency: { type: String, default: 'USD' },
  schedule: { type: String, enum: ['daily','weekly','monthly','yearly'], required: true },
  nextRun: { type: Date },
  note: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Recurring', RecurringSchema);