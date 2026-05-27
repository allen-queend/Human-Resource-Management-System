const router = require('express').Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const Employee = require('../models/Employee');
const { protect, allow } = require('../middleware/auth');

const uploadDir = path.join(__dirname, '..', 'uploads');
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });
const storage = multer.diskStorage({
  destination: (_, __, cb) => cb(null, uploadDir),
  filename: (_, file, cb) => cb(null, Date.now() + '-' + file.originalname),
});
const upload = multer({ storage });

router.use(protect);

router.get('/', async (req, res) => {
  const q = req.query.q ? { fullName: new RegExp(req.query.q, 'i') } : {};
  res.json(await Employee.find(q).populate('department'));
});

router.get('/:id', async (req, res) => {
  const e = await Employee.findById(req.params.id).populate('department');
  if (!e) return res.status(404).json({ message: 'Not found' });
  res.json(e);
});

router.post('/', allow('Administrator', 'HR Manager'), upload.single('photo'), async (req, res) => {
  const data = { ...req.body };
  if (req.file) data.photo = '/uploads/' + req.file.filename;
  const emp = await Employee.create(data);
  res.json(emp);
});

router.put('/:id', allow('Administrator', 'HR Manager'), upload.single('photo'), async (req, res) => {
  const data = { ...req.body };
  if (req.file) data.photo = '/uploads/' + req.file.filename;
  const emp = await Employee.findByIdAndUpdate(req.params.id, data, { new: true });
  res.json(emp);
});

router.delete('/:id', allow('Administrator', 'HR Manager'), async (req, res) => {
  await Employee.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
});

module.exports = router;
