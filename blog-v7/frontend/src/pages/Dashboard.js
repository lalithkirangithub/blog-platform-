import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { getMyPosts, deletePost } from '../utils/api';
import { formatDistanceToNow } from 'date-fns';
import { useAuth } from '../context/AuthContext';

export default function Dashboard() {
  const { user } = useAuth();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState('all');

  useEffect(() => { getMyPosts().then(r => setPosts(r.data.posts)).catch(() => toast.error('Failed')).finally(() => setLoading(false)); }, []);

  const del = async id => {
    if (!window.confirm('Delete permanently?')) return;
    try { await deletePost(id); setPosts(posts.filter(p => p.id !== id)); toast.success('Deleted'); }
    catch { toast.error('Failed'); }
  };

  const filtered = posts.filter(p => tab === 'all' ? true : p.status === tab);
  const stats = [
    { k: 'All',       v: posts.length,                                           c: 'var(--indigo-400)',  bg: 'var(--indigo-dim)',  b: 'var(--indigo-border)' },
    { k: 'Published', v: posts.filter(p => p.status==='published').length,       c: 'var(--green)',       bg: 'var(--green-dim)',   b: 'rgba(34,197,94,0.2)' },
    { k: 'Drafts',    v: posts.filter(p => p.status==='draft').length,            c: 'var(--amber)',       bg: 'var(--amber-dim)',   b: 'rgba(245,158,11,0.2)' },
    { k: 'Likes',     v: posts.reduce((s,p) => s+(p.likes?.length||0),0),        c: 'var(--z-300)',       bg: 'var(--z-800)',       b: 'var(--z-700)' },
    { k: 'Views',     v: posts.reduce((s,p) => s+(p.views||0),0),                c: 'var(--z-300)',       bg: 'var(--z-800)',       b: 'var(--z-700)' },
  ];

  return (
    <div style={{ maxWidth: 'var(--max-w)', margin: '0 auto', padding: '40px var(--pad)' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 800, letterSpacing: '-0.03em', marginBottom: 2 }}>Dashboard</h1>
          <p style={{ fontSize: 13, color: 'var(--z-600)' }}>Manage your stories · <span style={{ color: 'var(--indigo-400)' }}>{user?.username}</span></p>
        </div>
        <Link to="/create" className="btn btn-primary btn-sm">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M12 5v14M5 12h14"/></svg>
          New story
        </Link>
      </div>

      {/* Stats grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 10, marginBottom: 24 }}>
        {stats.map(s => (
          <div key={s.k} style={{ background: s.bg, border: '1px solid ' + s.b, borderRadius: 'var(--r-lg)', padding: '14px 16px', transition: 'transform 0.15s' }}
            onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-1px)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'none'}>
            <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.04em', textTransform: 'uppercase', color: s.c, marginBottom: 8, opacity: 0.8 }}>{s.k}</div>
            <div style={{ fontSize: 26, fontWeight: 800, letterSpacing: '-0.04em', color: 'var(--z-50)', lineHeight: 1 }}>{s.v}</div>
          </div>
        ))}
      </div>

      {/* Table */}
      <div style={{ background: 'var(--z-900)', border: '1px solid var(--z-800)', borderRadius: 'var(--r-xl)', overflow: 'hidden' }}>
        {/* Toolbar */}
        <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--z-800)', display: 'flex', alignItems: 'center', gap: 4, background: 'var(--z-900)' }}>
          {[['all','All'],['published','Published'],['draft','Drafts']].map(([v,l]) => (
            <button key={v} onClick={() => setTab(v)} style={{ padding: '4px 12px', border: `1px solid ${tab===v ? 'var(--z-700)' : 'transparent'}`, borderRadius: 'var(--r-sm)', cursor: 'pointer', fontFamily: 'var(--sans)', fontWeight: tab===v ? 600 : 400, fontSize: 13, background: tab===v ? 'var(--z-800)' : 'transparent', color: tab===v ? 'var(--z-100)' : 'var(--z-600)', transition: 'all 0.12s' }}>{l}</button>
          ))}
          <span style={{ marginLeft: 'auto', fontSize: 12, color: 'var(--z-700)' }}>{filtered.length} stories</span>
        </div>

        {loading ? <div className="spinner" /> : filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '52px 24px' }}>
            <div style={{ fontSize: 28, color: 'var(--z-700)', marginBottom: 10 }}>✦</div>
            <p style={{ fontSize: 15, fontWeight: 600, color: 'var(--z-400)', marginBottom: 4 }}>No stories yet</p>
            <p style={{ fontSize: 13, color: 'var(--z-700)', marginBottom: 18 }}>Start by writing your first story</p>
            <Link to="/create" className="btn btn-primary btn-sm">Write now</Link>
          </div>
        ) : (
          <div>
            {filtered.map((post, i) => (
              <div key={post.id} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '12px 16px', borderBottom: i < filtered.length-1 ? '1px solid var(--z-800)' : 'none', transition: 'background 0.1s' }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.015)'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                {post.coverImage && <img src={post.coverImage} alt="" style={{ width: 48, height: 48, objectFit: 'cover', borderRadius: 'var(--r-sm)', border: '1px solid var(--z-800)', flexShrink: 0 }} />}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', gap: 6, marginBottom: 3, alignItems: 'center' }}>
                    <span style={{ fontSize: 11, fontWeight: 600, color: post.status==='published' ? 'var(--green)' : 'var(--amber)', letterSpacing: '0.02em' }}>{post.status==='published' ? '● Live' : '○ Draft'}</span>
                    <span style={{ color: 'var(--z-700)', fontSize: 10 }}>·</span>
                    <span style={{ fontSize: 11, color: 'var(--z-600)' }}>{post.category}</span>
                  </div>
                  <div style={{ fontSize: 14, fontWeight: 600, letterSpacing: '-0.02em', color: 'var(--z-200)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{post.title}</div>
                  <div style={{ fontSize: 12, color: 'var(--z-700)', marginTop: 2, display: 'flex', gap: 10 }}>
                    <span>{formatDistanceToNow(new Date(post.createdAt),{addSuffix:true})}</span>
                    <span>♥ {post.likes?.length||0}</span>
                    <span>◎ {post.views}</span>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 4, flexShrink: 0 }}>
                  <Link to={'/post/'+post.slug} className="btn btn-ghost btn-xs">View</Link>
                  <Link to={'/edit/'+post.id} className="btn btn-ghost btn-xs">Edit</Link>
                  <button onClick={() => del(post.id)} className="btn btn-danger btn-xs">Delete</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
