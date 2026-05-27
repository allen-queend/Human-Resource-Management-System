const router = require('express').Router();
const Leave = require('../models/Leave');
const { protect, allow } = require('../middleware/auth');

router.use(protect);

router.post('/', async (req, res) => {
  const employee = req.body.employee || req.user.employee;
  res.json(await Leave.create({ ...req.body, employee }));
});

router.get('/me', async (req, res) =>
  res.json(await Leave.find({ employee: req.user.employee }).sort('-createdAt')));

router.get('/', allow('Administrator', 'HR Manager'), async (_req, res) =>
  res.json(await Leave.find().populate('employee').sort('-createdAt')));

router.put('/:id/approve', allow('Administrator', 'HR Manager'), async (req, res) =>
  res.json(await Leave.findByIdAndUpdate(req.params.id,
    { status: 'Approved', decidedBy: req.user.id }, { new: true })));

router.put('/:id/reject', allow('Administrator', 'HR Manager'), async (req, res) =>
  res.json(await Leave.findByIdAndUpdate(req.params.id,
    { status: 'Rejected', decidedBy: req.user.id }, { new: true })));

module.exports = router;
