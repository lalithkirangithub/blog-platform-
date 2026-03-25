const router = require('express').Router();
const { Post, User } = require('../models');
const { Op } = require('sequelize');
router.get('/', async (req, res) => { try { const { q, page=1, limit=10 } = req.query; if (!q) return res.status(400).json({ message:'Query required' }); const p = await Post.findAndCountAll({ where:{ status:'published', [Op.or]:[ { title:{ [Op.iLike]:'%'+q+'%' } }, { content:{ [Op.iLike]:'%'+q+'%' } }, { excerpt:{ [Op.iLike]:'%'+q+'%' } }, { category:{ [Op.iLike]:'%'+q+'%' } } ] }, include:[{ model:User, as:'author', attributes:['id','username','avatar'] }], order:[['createdAt','DESC']], limit:parseInt(limit), offset:(page-1)*limit }); res.json({ posts:p.rows, total:p.count, pages:Math.ceil(p.count/limit), query:q }); } catch(err){ res.status(500).json({ message:err.message }); } });
module.exports = router;
