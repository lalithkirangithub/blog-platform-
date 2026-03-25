const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');
const bcrypt = require('bcryptjs');
const User = sequelize.define('User', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  username: { type: DataTypes.STRING, unique: true, allowNull: false },
  email: { type: DataTypes.STRING, unique: true, allowNull: false },
  password: { type: DataTypes.STRING, allowNull: false },
  bio: { type: DataTypes.TEXT, defaultValue: '' },
  avatar: { type: DataTypes.STRING, defaultValue: '' },
  role: { type: DataTypes.ENUM('user','admin'), defaultValue: 'user' },
});
User.beforeCreate(async u => { u.password = await bcrypt.hash(u.password, 10); });
User.prototype.matchPassword = async function(p) { return bcrypt.compare(p, this.password); };
module.exports = User;
