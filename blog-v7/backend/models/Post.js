const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');
const Post = sequelize.define('Post', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  title: { type: DataTypes.STRING, allowNull: false },
  slug: { type: DataTypes.STRING, unique: true },
  content: { type: DataTypes.TEXT, allowNull: false },
  excerpt: { type: DataTypes.TEXT, defaultValue: '' },
  coverImage: { type: DataTypes.STRING, defaultValue: '' },
  category: { type: DataTypes.STRING, defaultValue: 'General' },
  tags: { type: DataTypes.ARRAY(DataTypes.STRING), defaultValue: [] },
  likes: { type: DataTypes.ARRAY(DataTypes.STRING), defaultValue: [] },
  views: { type: DataTypes.INTEGER, defaultValue: 0 },
  status: { type: DataTypes.ENUM('draft','published'), defaultValue: 'published' },
  authorId: { type: DataTypes.UUID },
});
module.exports = Post;
