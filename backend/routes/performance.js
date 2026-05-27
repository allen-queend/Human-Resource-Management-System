const router = require('express').Router();
const Performance = require('../models/Performance');
const { protect, allow } = require('../middleware/auth');

router.use(protect);

router.post('/', allow('Administrator', 'HR Manager'), async (req, res) =>
  res.json(await Performance.create({ ...req.body, evaluator: req.user.id })));

router.get('/', allow('Administrator', 'HR Manager'), async (_req, res) =>
  res.json(await Performance.find().populate('employee').sort('-createdAt')));

router.get('/me', async (req, res) =>
  res.json(await Performance.find({ employee: req.user.employee }).sort('-createdAt')));

module.exports = router;
