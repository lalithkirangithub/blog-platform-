import React from 'react';
import { Link } from 'react-router-dom';
import { formatDistanceToNow } from 'date-fns';

const CAT = {
  Technology:    { c: '#818cf8', bg: 'rgba(99,102,241,0.1)',   b: 'rgba(99,102,241,0.2)'  },
  Lifestyle:     { c: '#ec4899', bg: 'rgba(236,72,153,0.1)',   b: 'rgba(236,72,153,0.2)'  },
  Travel:        { c: '#22c55e', bg: 'rgba(34,197,94,0.1)',    b: 'rgba(34,197,94,0.2)'   },
  Food:          { c: '#f59e0b', bg: 'rgba(245,158,11,0.1)',   b: 'rgba(245,158,11,0.2)'  },
  Health:        { c: '#a855f7', bg: 'rgba(168,85,247,0.1)',   b: 'rgba(168,85,247,0.2)'  },
  Business:      { c: '#3b82f6', bg: 'rgba(59,130,246,0.1)',   b: 'rgba(59,130,246,0.2)'  },
  Education:     { c: '#06b6d4', bg: 'rgba(6,182,212,0.1)',    b: 'rgba(6,182,212,0.2)'   },
  Entertainment: { c: '#f97316', bg: 'rgba(249,115,22,0.1)',   b: 'rgba(249,115,22,0.2)'  },
  General:       { c: '#71717a', bg: 'rgba(113,113,122,0.1)', b: 'rgba(113,113,122,0.2)' },
};

function Avatar({ user, size = 24 }) {
  return (
    <div style={{ width: size, height: size, borderRadius: '50%', background: 'var(--indigo-dim)', border: '1px solid var(--indigo-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: size * 0.42, fontWeight: 600, color: 'var(--indigo-400)', overflow: 'hidden', flexShrink: 0 }}>
      {user?.avatar ? <img src={user.avatar} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : user?.username?.[0]?.toUpperCase()}
    </div>
  );
}

export default function PostCard({ post, featured = false }) {
  const cat = CAT[post.category] || CAT.General;
  const ago = formatDistanceToNow(new Date(post.createdAt), { addSuffix: true });
  const excerpt = post.excerpt || (post.content?.substring(0, 120) + '...');

  if (featured) {
    return (
      <article style={{ display: 'grid', gridTemplateColumns: '1fr 420px', background: 'var(--z-900)', border: '1px solid var(--z-800)', borderRadius: 'var(--r-2xl)', overflow: 'hidden', transition: 'border-color 0.15s, box-shadow 0.2s', minHeight: 300 }}
        onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--z-700)'; e.currentTarget.style.boxShadow = 'var(--s-md)'; }}
        onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--z-800)'; e.currentTarget.style.boxShadow = 'none'; }}>

        <div style={{ padding: '40px 44px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', borderRight: '1px solid var(--z-800)' }}>
          <div>
            <div style={{ display: 'flex', gap: 6, marginBottom: 20, alignItems: 'center' }}>
              <span style={{ padding: '2px 8px', borderRadius: 'var(--r-sm)', fontSize: 11, fontWeight: 500, background: cat.bg, color: cat.c, border: '1px solid ' + cat.b }}>{post.category}</span>
              <span style={{ padding: '2px 8px', borderRadius: 'var(--r-sm)', fontSize: 11, fontWeight: 500, background: 'rgba(245,158,11,0.08)', color: 'var(--amber)', border: '1px solid rgba(245,158,11,0.18)', display: 'flex', alignItems: 'center', gap: 3 }}>
                <span style={{ fontSize: 8 }}>★</span> Featured
              </span>
            </div>
            <Link to={'/post/' + post.slug}>
              <h2 style={{ fontSize: 'clamp(20px,2.5vw,26px)', fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.25, color: 'var(--z-50)', marginBottom: 14, transition: 'color 0.12s' }}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--indigo-400)'}
                onMouseLeave={e => e.currentTarget.style.color = 'var(--z-50)'}>
                {post.title}
              </h2>
            </Link>
            <p style={{ fontSize: 15, color: 'var(--z-500)', lineHeight: 1.7, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{excerpt}</p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: 24, borderTop: '1px solid var(--z-800)', marginTop: 28 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Avatar user={post.author} size={28} />
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--z-200)', letterSpacing: '-0.01em' }}>{post.author?.username}</div>
                <div style={{ fontSize: 11, color: 'var(--z-600)' }}>{ago}</div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 14, fontSize: 12, color: 'var(--z-600)' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 3 }}><span>♥</span> {post.likes?.length || 0}</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 3 }}><span>◎</span> {post.views || 0}</span>
            </div>
          </div>
        </div>

        <div style={{ position: 'relative', overflow: 'hidden', background: 'var(--z-850)' }}>
          {post.coverImage ? (
            <img src={post.coverImage} alt={post.title} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
              onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.04)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'} />
          ) : (
            <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 64, color: cat.c, opacity: 0.3, background: `radial-gradient(circle, ${cat.bg} 0%, transparent 70%)` }}>
              ✦
            </div>
          )}
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(15,15,18,0.5), transparent 40%)' }} />
        </div>
      </article>
    );
  }

  return (
    <article className="card" style={{ display: 'flex', flexDirection: 'column', cursor: 'default' }}>
      {/* Cover */}
      <div style={{ height: 176, overflow: 'hidden', background: 'var(--z-850)', flexShrink: 0, position: 'relative' }}>
        {post.coverImage ? (
          <>
            <img src={post.coverImage} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s' }}
              onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.06)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'} />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(9,9,11,0.6) 0%, transparent 55%)' }} />
          </>
        ) : (
          <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: `linear-gradient(145deg, ${cat.bg}, var(--z-850))`, fontSize: 36, color: cat.c, opacity: 0.5 }}>✦</div>
        )}
        <div style={{ position: 'absolute', top: 10, left: 10 }}>
          <span style={{ padding: '2px 8px', borderRadius: 'var(--r-sm)', fontSize: 11, fontWeight: 500, background: 'rgba(9,9,11,0.75)', color: cat.c, border: '1px solid ' + cat.b + '80', backdropFilter: 'blur(8px)' }}>{post.category}</span>
        </div>
      </div>

      {/* Body */}
      <div style={{ padding: '16px 18px', flex: 1, display: 'flex', flexDirection: 'column', gap: 10 }}>
        <Link to={'/post/' + post.slug}>
          <h3 style={{ fontSize: 15, fontWeight: 700, letterSpacing: '-0.02em', lineHeight: 1.4, color: 'var(--z-50)', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', transition: 'color 0.12s' }}
            onMouseEnter={e => e.currentTarget.style.color = 'var(--indigo-400)'}
            onMouseLeave={e => e.currentTarget.style.color = 'var(--z-50)'}>
            {post.title}
          </h3>
        </Link>
        <p style={{ fontSize: 13, color: 'var(--z-600)', lineHeight: 1.6, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', flex: 1 }}>{excerpt}</p>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: 10, borderTop: '1px solid var(--z-800)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Avatar user={post.author} size={20} />
            <span style={{ fontSize: 12, color: 'var(--z-500)', fontWeight: 500, letterSpacing: '-0.01em' }}>{post.author?.username}</span>
          </div>
          <div style={{ display: 'flex', gap: 10, fontSize: 11, color: 'var(--z-700)' }}>
            <span>♥ {post.likes?.length || 0}</span>
            <span>·</span>
            <span>{ago}</span>
          </div>
        </div>
      </div>
    </article>
  );
}
