const router = require('express').Router();
const Payroll = require('../models/Payroll');
const { protect, allow } = require('../middleware/auth');

router.use(protect);

const calcNet = (p) =>
  (p.basic || 0) + (p.overtime || 0) + (p.allowances || 0) + (p.bonus || 0) -
  (p.deductions || 0) - (p.tax || 0);

router.post('/', allow('Administrator', 'HR Manager'), async (req, res) => {
  const data = { ...req.body };
  data.net = calcNet(data);
  const rec = await Payroll.findOneAndUpdate(
    { employee: data.employee, month: data.month },
    data, { upsert: true, new: true }
  );
  res.json(rec);
});

router.get('/', allow('Administrator', 'HR Manager'), async (req, res) => {
  const filter = {};
  if (req.query.month) filter.month = req.query.month;
  if (req.query.employee) filter.employee = req.query.employee;
  res.json(await Payroll.find(filter).populate('employee'));
});

router.get('/me', async (req, res) =>
  res.json(await Payroll.find({ employee: req.user.employee }).sort('-month')));

router.get('/payslip/:id', async (req, res) => {
  const p = await Payroll.findById(req.params.id).populate('employee');
  if (!p) return res.status(404).json({ message: 'Not found' });
  res.json(p);
});

module.exports = router;
