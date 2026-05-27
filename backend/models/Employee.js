const mongoose = require('mongoose');

const employeeSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  gender: { type: String, enum: ['Male', 'Female', 'Other'] },
  dateOfBirth: Date,
  email: { type: String, required: true, unique: true, lowercase: true },
  phone: String,
  address: String,
  position: String,
  department: { type: mongoose.Schema.Types.ObjectId, ref: 'Department' },
  salary: { type: Number, default: 0 },
  joiningDate: { type: Date, default: Date.now },
  photo: String,
  status: { type: String, enum: ['Active', 'Inactive'], default: 'Active' },
}, { timestamps: true });

module.exports = mongoose.model('Employee', employeeSchema);
