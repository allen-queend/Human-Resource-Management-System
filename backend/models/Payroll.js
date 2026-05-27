const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  employee: { type: mongoose.Schema.Types.ObjectId, ref: 'Employee', required: true },
  month: { type: String, required: true }, // YYYY-MM
  basic: { type: Number, default: 0 },
  overtime: { type: Number, default: 0 },
  allowances: { type: Number, default: 0 },
  bonus: { type: Number, default: 0 },
  deductions: { type: Number, default: 0 },
  tax: { type: Number, default: 0 },
  net: { type: Number, default: 0 },
  paid: { type: Boolean, default: false },
}, { timestamps: true });
schema.index({ employee: 1, month: 1 }, { unique: true });
module.exports = mongoose.model('Payroll', schema);
