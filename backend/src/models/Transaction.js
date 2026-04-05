const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  title: { type: String, required: true, trim: true },
  amount: { type: Number, required: true },
  type: { type: String, enum: ['expense', 'income'], required: true },
  category: {
    type: String,
    required: true,
    enum: ['Food', 'Transport', 'Utilities', 'Housing', 'Entertainment', 'Healthcare', 'Salary', 'Investment', 'Other']
  },
  date: { type: Date, default: Date.now, index: true },
  note: { type: String, trim: true }
}, { timestamps: true });

transactionSchema.index({ user: 1, date: -1 });

module.exports = mongoose.model('Transaction', transactionSchema);
