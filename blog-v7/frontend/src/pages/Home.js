import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import PostCard from '../components/PostCard';
import { getPosts } from '../utils/api';

const CATS = ['All','Technology','Lifestyle','Travel','Food','Health','Business','Education','Entertainment'];

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cat, setCat] = useState('All');

  useEffect(() => {
    setLoading(true);
    const p = cat !== 'All' ? { category: cat } : {};
    getPosts(p).then(r => setPosts(r.data.posts)).catch(() => {}).finally(() => setLoading(false));
  }, [cat]);

  const featured = posts[0];
  const rest = posts.slice(1);

  return (
    <div>
      {/* ── HERO ── */}
      <section style={{ position: 'relative', padding: 'clamp(64px,10vw,120px) var(--pad) clamp(48px,8vw,96px)', overflow: 'hidden' }}>
        {/* Grid lines */}
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)', backgroundSize: '48px 48px', pointerEvents: 'none', maskImage: 'radial-gradient(ellipse at center, black 40%, transparent 80%)' }} />
        {/* Ambient glow */}
        <div style={{ position: 'absolute', top: '0%', left: '50%', transform: 'translateX(-50%)', width: 700, height: 400, background: 'radial-gradient(ellipse, rgba(99,102,241,0.09) 0%, transparent 65%)', pointerEvents: 'none' }} />

        <div style={{ maxWidth: 680, margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 1 }}>

          {/* Announcement chip */}
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '4px 12px 4px 4px', background: 'var(--z-900)', border: '1px solid var(--z-800)', borderRadius: 'var(--r-pill)', fontSize: 13, color: 'var(--z-400)', marginBottom: 28, cursor: 'pointer', transition: 'border-color 0.15s' }}
            onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--z-700)'}
            onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--z-800)'}>
            <span style={{ background: 'var(--indigo)', color: 'white', borderRadius: 'var(--r-pill)', padding: '2px 9px', fontSize: 11, fontWeight: 600, letterSpacing: '0.02em' }}>NEW</span>
            <span>AI writing assistant now available</span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </div>

          <h1 style={{ fontSize: 'clamp(40px, 6vw, 64px)', fontWeight: 900, letterSpacing: '-0.04em', lineHeight: 1.06, marginBottom: 20 }}>
            <span className="text-gradient">A better place</span>
            <br />
            <span style={{ color: 'var(--z-50)' }}>to read & write.</span>
          </h1>

          <p style={{ fontSize: 17, color: 'var(--z-500)', lineHeight: 1.75, maxWidth: 480, margin: '0 auto 36px', fontWeight: 400, letterSpacing: '-0.01em' }}>
            Thoughtful stories on technology, design, culture, and ideas that shape our world.
          </p>

          <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/register" className="btn btn-primary btn-lg">
              Start writing free
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </Link>
            <a href="#feed" className="btn btn-secondary btn-lg">Explore stories</a>
          </div>

          {/* Stats */}
          <div style={{ display: 'flex', gap: 0, justifyContent: 'center', marginTop: 52, border: '1px solid var(--z-800)', borderRadius: 'var(--r-xl)', overflow: 'hidden', display: 'inline-flex', background: 'var(--z-900)' }}>
            {[['10K+', 'Writers'], ['75K+', 'Stories'], ['2M+', 'Reads']].map(([n, l], i, arr) => (
              <div key={l} style={{ padding: '14px 28px', textAlign: 'center', borderRight: i < arr.length - 1 ? '1px solid var(--z-800)' : 'none' }}>
                <div style={{ fontSize: 18, fontWeight: 800, letterSpacing: '-0.03em', color: 'var(--z-50)' }}>{n}</div>
                <div style={{ fontSize: 12, color: 'var(--z-600)', marginTop: 2 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEED ── */}
      <section id="feed" style={{ maxWidth: 'var(--max-w)', margin: '0 auto', padding: '0 var(--pad) 80px' }}>
        {/* Tabs */}
        <div style={{ display: 'flex', gap: 2, padding: '0 0 20px', borderBottom: '1px solid var(--z-800)', marginBottom: 32, overflowX: 'auto', scrollbarWidth: 'none' }}>
          {CATS.map(c => (
            <button key={c} onClick={() => setCat(c)} style={{ padding: '6px 14px', borderRadius: 'var(--r-sm)', border: 'none', cursor: 'pointer', fontFamily: 'var(--sans)', fontWeight: cat === c ? 600 : 400, fontSize: 13, background: cat === c ? 'var(--z-800)' : 'transparent', color: cat === c ? 'var(--z-100)' : 'var(--z-500)', border: `1px solid ${cat === c ? 'var(--z-700)' : 'transparent'}`, transition: 'all 0.12s', flexShrink: 0, letterSpacing: '-0.01em' }}
              onMouseEnter={e => { if (cat !== c) { e.currentTarget.style.color = 'var(--z-300)'; e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; }}}
              onMouseLeave={e => { if (cat !== c) { e.currentTarget.style.color = 'var(--z-500)'; e.currentTarget.style.background = 'transparent'; }}}>
              {c}
            </button>
          ))}
        </div>

        {loading ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(290px,1fr))', gap: 16 }}>
            {[1,2,3,4,5,6].map(i => (
              <div key={i} style={{ background: 'var(--z-900)', border: '1px solid var(--z-800)', borderRadius: 'var(--r-xl)', overflow: 'hidden' }}>
                <div className="skeleton" style={{ height: 176 }} />
                <div style={{ padding: '16px 18px' }}>
                  <div className="skeleton" style={{ height: 10, width: '25%', marginBottom: 12 }} />
                  <div className="skeleton" style={{ height: 16, marginBottom: 7 }} />
                  <div className="skeleton" style={{ height: 16, width: '65%', marginBottom: 14 }} />
                  <div className="skeleton" style={{ height: 10, width: '45%' }} />
                </div>
              </div>
            ))}
          </div>
        ) : posts.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px 24px', background: 'var(--z-900)', border: '1px solid var(--z-800)', borderRadius: 'var(--r-2xl)' }}>
            <div style={{ width: 44, height: 44, background: 'var(--indigo-dim)', border: '1px solid var(--indigo-border)', borderRadius: 'var(--r-lg)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', fontSize: 20 }}>✦</div>
            <h3 style={{ fontSize: 18, fontWeight: 700, letterSpacing: '-0.02em', marginBottom: 6 }}>No stories yet</h3>
            <p style={{ color: 'var(--z-600)', fontSize: 14, marginBottom: 20 }}>Be the first to share ideas here</p>
            <Link to="/create" className="btn btn-primary btn-sm">Write a story</Link>
          </div>
        ) : (
          <>
            {featured && cat === 'All' && (
              <div style={{ marginBottom: 40 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
                  <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--z-600)' }}>Featured</span>
                  <div style={{ flex: 1, height: 1, background: 'var(--z-800)' }} />
                </div>
                <PostCard post={featured} featured />
              </div>
            )}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
              <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--z-600)' }}>{cat === 'All' ? 'Latest stories' : cat}</span>
              <span style={{ fontSize: 12, color: 'var(--z-700)', background: 'var(--z-900)', border: '1px solid var(--z-800)', padding: '2px 9px', borderRadius: 'var(--r-pill)' }}>{posts.length}</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(290px,1fr))', gap: 16 }}>
              {(cat === 'All' ? rest : posts).map((p, i) => (
                <div key={p.id} className="anim-fade-up" style={{ animationDelay: (i * 0.04) + 's' }}>
                  <PostCard post={p} />
                </div>
              ))}
            </div>
          </>
        )}
      </section>
    </div>
  );
}
