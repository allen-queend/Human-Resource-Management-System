const router = require('express').Router();
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const User = require('../models/User');
const { protect } = require('../middleware/auth');

const sign = (u) => jwt.sign(
  { id: u._id, role: u.role, name: u.name, email: u.email, employee: u.employee },
  process.env.JWT_SECRET,
  { expiresIn: process.env.JWT_EXPIRES || '7d' }
);

router.post('/register', async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    if (!name || !email || !password) return res.status(400).json({ message: 'Missing fields' });
    if (await User.findOne({ email })) return res.status(400).json({ message: 'Email already used' });
    const user = await User.create({ name, email, password, role: role || 'Employee' });
    res.json({ token: sign(user), user: { id: user._id, name, email, role: user.role } });
  } catch (e) { res.status(500).json({ message: e.message }); }
});

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || !(await user.matchPassword(password)))
      return res.status(401).json({ message: 'Invalid credentials' });
    res.json({ token: sign(user), user: { id: user._id, name: user.name, email, role: user.role, employee: user.employee } });
  } catch (e) { res.status(500).json({ message: e.message }); }
});

router.post('/logout', (_req, res) => res.json({ message: 'Logged out' }));

router.post('/forgot-password', async (req, res) => {
  const user = await User.findOne({ email: req.body.email });
  if (!user) return res.status(404).json({ message: 'No user' });
  const token = crypto.randomBytes(20).toString('hex');
  user.resetToken = token;
  user.resetExpires = Date.now() + 3600000;
  await user.save();
  res.json({ message: 'Reset token issued', token });
});

router.post('/reset-password', async (req, res) => {
  const { token, password } = req.body;
  const user = await User.findOne({ resetToken: token, resetExpires: { $gt: Date.now() } });
  if (!user) return res.status(400).json({ message: 'Invalid or expired token' });
  user.password = password;
  user.resetToken = undefined;
  user.resetExpires = undefined;
  await user.save();
  res.json({ message: 'Password reset' });
});

router.get('/me', protect, (req, res) => res.json(req.user));

module.exports = router;
