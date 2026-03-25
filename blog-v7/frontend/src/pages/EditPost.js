import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { getMyPosts, updatePost } from '../utils/api';
import PostForm from '../components/PostForm';
export default function EditPost() {
  const { id } = useParams(); const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(false);
  useEffect(() => { getMyPosts().then(r => { const f = r.data.posts.find(p => p.id === id); if (!f) { toast.error('Not found'); navigate('/dashboard'); } else setPost(f); }).catch(() => navigate('/dashboard')); }, [id, navigate]);
  const handleSubmit = async d => { setLoading(true); try { const r = await updatePost(id, d); toast.success('Updated!'); navigate('/post/' + r.data.post.slug); } catch (err) { toast.error(err.response?.data?.message || 'Failed'); } finally { setLoading(false); } };
  if (!post) return <div className="spinner" />;
  return <div style={{ maxWidth:760, margin:'0 auto', padding:'44px var(--pad)' }}><h1 style={{ fontSize:24, fontWeight:700, letterSpacing:'-0.03em', marginBottom:28, color:'var(--t-1)' }}>Edit story</h1><PostForm onSubmit={handleSubmit} loading={loading} initial={post} /></div>;
}
