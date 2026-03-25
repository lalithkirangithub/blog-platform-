import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { searchPosts } from '../utils/api';
import PostCard from '../components/PostCard';
export default function SearchResults() {
  const [sp] = useSearchParams(); const q = sp.get('q') || '';
  const [posts, setPosts] = useState([]); const [loading, setLoading] = useState(false); const [total, setTotal] = useState(0);
  useEffect(() => { if (!q) return; setLoading(true); searchPosts({ q }).then(r => { setPosts(r.data.posts); setTotal(r.data.total); }).catch(() => {}).finally(() => setLoading(false)); }, [q]);
  return (
    <div style={{ maxWidth:'var(--max-w)', margin:'0 auto', padding:'44px var(--pad)' }}>
      <h1 style={{ fontSize:24, fontWeight:700, letterSpacing:'-0.03em', marginBottom:6, color:'var(--t-1)' }}>Search results</h1>
      <p style={{ fontSize:14, color:'var(--t-4)', marginBottom:28 }}>{q ? total + ' results for "' + q + '"' : 'Enter a search term'}</p>
      {loading ? <div className="spinner" /> : posts.length === 0 && q ? <p style={{ color:'var(--t-5)', fontSize:14 }}>No stories found for "{q}"</p> :
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(290px,1fr))', gap:18 }}>{posts.map(p => <PostCard key={p.id} post={p} />)}</div>}
    </div>
  );
}
