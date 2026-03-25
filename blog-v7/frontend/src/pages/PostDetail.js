import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { formatDistanceToNow } from 'date-fns';
import { toast } from 'react-toastify';
import { getPost, likePost, createComment, deleteComment, deletePost } from '../utils/api';
import { useAuth } from '../context/AuthContext';
export default function PostDetail() {
  const { slug } = useParams(); const { user } = useAuth(); const navigate = useNavigate();
  const [post, setPost] = useState(null); const [comments, setComments] = useState([]); const [loading, setLoading] = useState(true);
  const [commentText, setCommentText] = useState(''); const [submitting, setSubmitting] = useState(false);
  const [liked, setLiked] = useState(false); const [likeCount, setLikeCount] = useState(0);
  useEffect(() => {
    getPost(slug).then(r => { setPost(r.data.post); setComments(r.data.comments); setLikeCount(r.data.post.likes?.length || 0); if (user) setLiked(r.data.post.likes?.includes(user.id)); })
      .catch(() => navigate('/')).finally(() => setLoading(false));
  }, [slug, navigate, user]);
  const handleLike = async () => { if (!user) { toast.info('Sign in to like'); return; } try { const r = await likePost(post.id); setLiked(r.data.liked); setLikeCount(r.data.likes); } catch { toast.error('Failed'); } };
  const handleComment = async e => { e.preventDefault(); if (!commentText.trim()) return; setSubmitting(true); try { const r = await createComment({ content: commentText, postId: post.id }); setComments([r.data.comment, ...comments]); setCommentText(''); toast.success('Comment added!'); } catch (err) { toast.error(err.response?.data?.message || 'Failed'); } finally { setSubmitting(false); } };
  const handleDeleteComment = async id => { if (!window.confirm('Delete?')) return; try { await deleteComment(id); setComments(comments.filter(c => c.id !== id)); } catch { toast.error('Failed'); } };
  const handleDeletePost = async () => { if (!window.confirm('Delete post permanently?')) return; try { await deletePost(post.id); toast.success('Deleted'); navigate('/dashboard'); } catch { toast.error('Failed'); } };
  if (loading) return <div className="spinner" />;
  if (!post) return null;
  const isAuthor = user && post.author?.id === user.id;
  const s = { background:'var(--bg-3)', border:'1px solid var(--line)', borderRadius:'var(--r-md)' };
  return (
    <div style={{ maxWidth:740, margin:'0 auto', padding:'44px var(--pad)' }}>
      <div style={{ display:'flex', gap:6, marginBottom:20, flexWrap:'wrap', alignItems:'center' }}>
        <Link to="/" style={{ fontSize:13, color:'var(--t-4)', transition:'color 0.15s' }} onMouseEnter={e=>e.currentTarget.style.color='var(--t-2)'} onMouseLeave={e=>e.currentTarget.style.color='var(--t-4)'}>Home</Link>
        <span style={{ color:'var(--t-5)' }}>/</span>
        <span style={{ fontSize:11, fontWeight:600, letterSpacing:'0.04em', textTransform:'uppercase', color:'var(--p-light)', background:'var(--p-dim)', border:'1px solid rgba(99,102,241,0.2)', padding:'2px 8px', borderRadius:'var(--r-xs)' }}>{post.category}</span>
      </div>
      {post.coverImage && <div style={{ borderRadius:'var(--r-xl)', overflow:'hidden', marginBottom:32, border:'1px solid var(--line)', height:360 }}><img src={post.coverImage} alt={post.title} style={{ width:'100%', height:'100%', objectFit:'cover' }} /></div>}
      <h1 style={{ fontSize:'clamp(26px, 4vw, 38px)', fontWeight:700, letterSpacing:'-0.03em', lineHeight:1.15, marginBottom:20, color:'var(--t-1)' }}>{post.title}</h1>
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:32, flexWrap:'wrap', gap:12 }}>
        <div style={{ display:'flex', alignItems:'center', gap:10 }}>
          <Link to={'/profile/' + post.author?.username} style={{ width:36, height:36, borderRadius:'50%', background:'var(--p-dim)', border:'1.5px solid rgba(99,102,241,0.25)', display:'flex', alignItems:'center', justifyContent:'center', fontWeight:700, fontSize:13, color:'var(--p-light)', overflow:'hidden' }}>
            {post.author?.avatar ? <img src={post.author.avatar} alt="" style={{ width:'100%', height:'100%', objectFit:'cover' }} /> : post.author?.username?.[0]?.toUpperCase()}
          </Link>
          <div>
            <div style={{ fontSize:14, fontWeight:500, color:'var(--t-2)', letterSpacing:'-0.01em' }}>{post.author?.username}</div>
            <div style={{ fontSize:12, color:'var(--t-5)' }}>{formatDistanceToNow(new Date(post.createdAt), { addSuffix:true })}</div>
          </div>
        </div>
        <div style={{ display:'flex', gap:8, alignItems:'center' }}>
          <span style={{ fontSize:13, color:'var(--t-5)' }}>◎ {post.views}</span>
          <button onClick={handleLike} style={{ display:'flex', alignItems:'center', gap:5, padding:'6px 12px', border:'1px solid ' + (liked ? 'rgba(244,114,182,0.3)' : 'var(--line)'), borderRadius:'var(--r-sm)', background: liked ? 'var(--pink-dim)' : 'var(--bg-3)', cursor:'pointer', fontSize:13, color: liked ? 'var(--pink)' : 'var(--t-4)', fontWeight:500, transition:'all 0.15s' }}>
            {liked ? '♥' : '♡'} {likeCount}
          </button>
          {isAuthor && (<>
            <Link to={'/edit/' + post.id} className="btn btn-ghost btn-sm">Edit</Link>
            <button onClick={handleDeletePost} className="btn btn-danger btn-sm">Delete</button>
          </>)}
        </div>
      </div>
      {post.tags?.length > 0 && <div style={{ display:'flex', gap:5, marginBottom:32, flexWrap:'wrap' }}>{post.tags.map(t => <span key={t} className="tag">#{t}</span>)}</div>}
      <div className="prose" style={{ marginBottom:56 }}><ReactMarkdown remarkPlugins={[remarkGfm]}>{post.content}</ReactMarkdown></div>
      <div style={{ height:1, background:'var(--line)', marginBottom:40 }} />
      <div>
        <h2 style={{ fontSize:18, fontWeight:600, letterSpacing:'-0.02em', marginBottom:20, color:'var(--t-1)' }}>Comments ({comments.length})</h2>
        {user ? (
          <form onSubmit={handleComment} style={{ marginBottom:28 }}>
            <textarea value={commentText} onChange={e=>setCommentText(e.target.value)} placeholder="Share your thoughts..." rows={3} style={{ ...s, marginBottom:10, resize:'vertical' }} required />
            <button type="submit" disabled={submitting} className="btn btn-primary btn-sm">{submitting ? 'Posting...' : 'Post comment'}</button>
          </form>
        ) : (
          <div style={{ padding:18, textAlign:'center', marginBottom:24, background:'var(--bg-2)', border:'1px solid var(--line)', borderRadius:'var(--r-lg)' }}>
            <Link to="/login" className="btn btn-primary btn-sm">Sign in to comment</Link>
          </div>
        )}
        <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
          {comments.map(c => (
            <div key={c.id} style={{ background:'var(--bg-2)', border:'1px solid var(--line)', borderRadius:'var(--r-lg)', padding:'14px 16px' }}>
              <div style={{ display:'flex', justifyContent:'space-between', marginBottom:8, alignItems:'center' }}>
                <span style={{ fontSize:13, fontWeight:500, color:'var(--t-2)', letterSpacing:'-0.01em' }}>{c.author?.username}</span>
                <div style={{ display:'flex', gap:8, alignItems:'center', fontSize:12, color:'var(--t-5)' }}>
                  <span>{formatDistanceToNow(new Date(c.createdAt), { addSuffix:true })}</span>
                  {user && (user.id === c.author?.id || user.role === 'admin') && (
                    <button onClick={() => handleDeleteComment(c.id)} style={{ color:'var(--red)', background:'none', border:'none', cursor:'pointer', fontSize:12, fontFamily:'var(--sans)' }}>Delete</button>
                  )}
                </div>
              </div>
              <p style={{ fontSize:14, color:'var(--t-3)', lineHeight:1.65, margin:0 }}>{c.content}</p>
            </div>
          ))}
          {comments.length === 0 && <p style={{ textAlign:'center', color:'var(--t-5)', padding:'24px 0', fontSize:14 }}>No comments yet.</p>}
        </div>
      </div>
    </div>
  );
}
