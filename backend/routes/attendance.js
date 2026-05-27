const router = require('express').Router();
const Attendance = require('../models/Attendance');
const { protect, allow } = require('../middleware/auth');

router.use(protect);

const today = () => new Date().toISOString().slice(0, 10);

router.post('/check-in', async (req, res) => {
  const employee = req.body.employee || req.user.employee;
  if (!employee) return res.status(400).json({ message: 'Employee not linked' });
  const date = today();
  const now = new Date();
  const late = now.getHours() >= 9 && now.getMinutes() > 0;
  const rec = await Attendance.findOneAndUpdate(
    { employee, date },
    { $setOnInsert: { checkIn: now, late, status: 'Present' } },
    { upsert: true, new: true }
  );
  res.json(rec);
});

router.post('/check-out', async (req, res) => {
  const employee = req.body.employee || req.user.employee;
  const date = today();
  const rec = await Attendance.findOneAndUpdate(
    { employee, date }, { checkOut: new Date() }, { new: true }
  );
  res.json(rec);
});

router.get('/', allow('Administrator', 'HR Manager'), async (req, res) => {
  const filter = {};
  if (req.query.employee) filter.employee = req.query.employee;
  if (req.query.date) filter.date = req.query.date;
  res.json(await Attendance.find(filter).populate('employee'));
});

router.get('/me', async (req, res) => {
  res.json(await Attendance.find({ employee: req.user.employee }).sort('-date'));
});

router.get('/late', allow('Administrator', 'HR Manager'), async (_req, res) => {
  res.json(await Attendance.find({ late: true }).populate('employee'));
});

module.exports = router;
