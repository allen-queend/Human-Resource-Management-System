const router = require('express').Router();
const Department = require('../models/Department');
const Employee = require('../models/Employee');
const { protect, allow } = require('../middleware/auth');

router.use(protect);

router.get('/', async (_req, res) => res.json(await Department.find()));
router.post('/', allow('Administrator', 'HR Manager'), async (req, res) =>
  res.json(await Department.create(req.body)));
router.put('/:id', allow('Administrator', 'HR Manager'), async (req, res) =>
  res.json(await Department.findByIdAndUpdate(req.params.id, req.body, { new: true })));
router.delete('/:id', allow('Administrator', 'HR Manager'), async (req, res) => {
  await Department.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
});

router.post('/assign', allow('Administrator', 'HR Manager'), async (req, res) => {
  const { employeeId, departmentId } = req.body;
  const emp = await Employee.findByIdAndUpdate(employeeId, { department: departmentId }, { new: true });
  res.json(emp);
});

module.exports = router;
