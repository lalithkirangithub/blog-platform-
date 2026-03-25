const router = require('express').Router();
const { User, Post } = require('../models');
const { protect } = require('../middleware/auth');
router.get('/:username', async (req, res) => { try { const u = await User.findOne({ where:{ username:req.params.username }, attributes:{ exclude:['password'] } }); if (!u) return res.status(404).json({ message:'Not found' }); const posts = await Post.findAll({ where:{ authorId:u.id, status:'published' }, order:[['createdAt','DESC']] }); res.json({ user:u, posts }); } catch(err){ res.status(500).json({ message:err.message }); } });
router.put('/profile/update', protect, async (req, res) => { try { const { bio, avatar } = req.body; await req.user.update({ bio, avatar }); res.json({ user:req.user }); } catch(err){ res.status(400).json({ message:err.message }); } });
module.exports = router;
