const User = require('./User'); const Post = require('./Post'); const Comment = require('./Comment');
User.hasMany(Post, { foreignKey:'authorId', as:'posts' }); Post.belongsTo(User, { foreignKey:'authorId', as:'author' });
User.hasMany(Comment, { foreignKey:'authorId', as:'comments' }); Comment.belongsTo(User, { foreignKey:'authorId', as:'author' });
Post.hasMany(Comment, { foreignKey:'postId', as:'comments' }); Comment.belongsTo(Post, { foreignKey:'postId', as:'post' });
module.exports = { User, Post, Comment };
