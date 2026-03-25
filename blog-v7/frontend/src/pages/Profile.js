import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getUserProfile } from '../utils/api';
import PostCard from '../components/PostCard';

export default function Profile() {
  const { username } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => { getUserProfile(username).then(r => setData(r.data)).catch(()=>{}).finally(() => setLoading(false)); }, [username]);

  if (loading) return <div className="spinner" />;
  if (!data) return <div style={{ textAlign:'center', padding:80, color:'var(--z-600)', fontSize:15 }}>User not found</div>;

  const totalLikes = data.posts.reduce((s,p) => s+(p.likes?.length||0), 0);
  const totalViews = data.posts.reduce((s,p) => s+(p.views||0), 0);

  return (
    <div style={{ maxWidth:'var(--max-w)', margin:'0 auto', padding:'48px var(--pad)' }}>
      <div style={{ display:'flex', gap:24, alignItems:'flex-start', paddingBottom:32, borderBottom:'1px solid var(--z-800)', marginBottom:36, flexWrap:'wrap' }}>
        <div style={{ width:72, height:72, borderRadius:'50%', background:'var(--indigo-dim)', border:'2px solid var(--indigo-border)', display:'flex', alignItems:'center', justifyContent:'center', fontWeight:800, fontSize:28, color:'var(--indigo-400)', overflow:'hidden', flexShrink:0 }}>
          {data.user.avatar ? <img src={data.user.avatar} alt="" style={{ width:'100%', height:'100%', objectFit:'cover' }} /> : data.user.username?.[0]?.toUpperCase()}
        </div>
        <div style={{ flex:1 }}>
          <h1 style={{ fontSize:22, fontWeight:800, letterSpacing:'-0.03em', marginBottom:4 }}>{data.user.username}</h1>
          <p style={{ fontSize:14, color:'var(--z-500)', lineHeight:1.65, marginBottom:20, maxWidth:460 }}>{data.user.bio || 'No bio yet.'}</p>
          <div style={{ display:'flex', gap:24 }}>
            {[['Stories',data.posts.length],['Likes',totalLikes],['Views',totalViews]].map(([l,v]) => (
              <div key={l}>
                <div style={{ fontSize:20, fontWeight:800, letterSpacing:'-0.03em', color:'var(--z-50)' }}>{v}</div>
                <div style={{ fontSize:12, color:'var(--z-600)', marginTop:1 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(280px,1fr))', gap:16 }}>
        {data.posts.length === 0 ? <p style={{ color:'var(--z-600)', fontSize:14 }}>No published stories yet.</p>
          : data.posts.map(post => <PostCard key={post.id} post={post} />)}
      </div>
    </div>
  );
}
