import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { createPost } from '../utils/api';
import PostForm from '../components/PostForm';
export default function CreatePost() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const handleSubmit = async d => { setLoading(true); try { const r = await createPost(d); toast.success('Published!'); navigate('/post/' + r.data.post.slug); } catch (err) { toast.error(err.response?.data?.message || 'Failed'); } finally { setLoading(false); } };
  return <div style={{ maxWidth:760, margin:'0 auto', padding:'44px var(--pad)' }}><h1 style={{ fontSize:24, fontWeight:700, letterSpacing:'-0.03em', marginBottom:6, color:'var(--t-1)' }}>New story</h1><p style={{ fontSize:14, color:'var(--t-4)', marginBottom:28 }}>Share your ideas with the world</p><PostForm onSubmit={handleSubmit} loading={loading} /></div>;
}
