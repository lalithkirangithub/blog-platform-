const jwt = require('jsonwebtoken');
const { User } = require('../models');
const protect = async (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'Not authorized' });
  try { const d = jwt.verify(token, process.env.JWT_SECRET); req.user = await User.findByPk(d.id, { attributes: { exclude: ['password'] } }); next(); }
  catch { res.status(401).json({ message: 'Invalid token' }); }
};
module.exports = { protect };
