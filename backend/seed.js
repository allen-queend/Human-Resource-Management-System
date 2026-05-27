require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const User = require('./models/User');
const Department = require('./models/Department');

(async () => {
  await connectDB();
  const depts = ['Administrator', 'Finance', 'IT', 'Marketing', 'Human Resources'];
  for (const name of depts) {
    await Department.updateOne({ name }, { $setOnInsert: { name } }, { upsert: true });
  }
  const email = 'admin@hrms.com';
  if (!(await User.findOne({ email }))) {
    await User.create({ name: 'HR Admin', email, password: 'admin123', role: 'HR Manager' });
    console.log('Seeded HR Manager:', email, '/ admin123');
  } else {
    console.log('HR Manager already exists');
  }
  await mongoose.disconnect();
  process.exit(0);
})();
