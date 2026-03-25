const router = require('express').Router();
const jwt = require('jsonwebtoken');
const { User } = require('../models');
const sign = id => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRE });
router.post('/register', async (req, res) => { try { const { username, email, password } = req.body; const u = await User.create({ username, email, password }); res.status(201).json({ token: sign(u.id), user: { id:u.id, username, email, role:u.role } }); } catch (err) { res.status(400).json({ message: err.message }); } });
router.post('/login', async (req, res) => { try { const { email, password } = req.body; const u = await User.findOne({ where: { email } }); if (!u || !(await u.matchPassword(password))) return res.status(401).json({ message: 'Invalid credentials' }); res.json({ token: sign(u.id), user: { id:u.id, username:u.username, email, role:u.role, avatar:u.avatar, bio:u.bio } }); } catch (err) { res.status(400).json({ message: err.message }); } });
module.exports = router;
