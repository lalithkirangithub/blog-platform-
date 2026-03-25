const router = require('express').Router();
const { Comment, User } = require('../models');
const { protect } = require('../middleware/auth');
router.post('/', protect, async (req, res) => { try { const { content, postId } = req.body; const c = await Comment.create({ content, postId, authorId:req.user.id }); const full = await Comment.findByPk(c.id, { include:[{ model:User, as:'author', attributes:['id','username','avatar'] }] }); res.status(201).json({ comment:full }); } catch(err){ res.status(400).json({ message:err.message }); } });
router.delete('/:id', protect, async (req, res) => { try { const c = await Comment.findByPk(req.params.id); if (!c) return res.status(404).json({ message:'Not found' }); if (c.authorId !== req.user.id && req.user.role !== 'admin') return res.status(403).json({ message:'Not authorized' }); await c.destroy(); res.json({ message:'Deleted' }); } catch(err){ res.status(500).json({ message:err.message }); } });
module.exports = router;
