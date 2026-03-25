import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const loc = useLocation();
  const [q, setQ] = useState('');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const go = e => { e.preventDefault(); if (q.trim()) { navigate('/search?q=' + encodeURIComponent(q)); setQ(''); } };

  return (
    <header style={{
      position: 'sticky', top: 0, zIndex: 1000,
      background: scrolled ? 'rgba(9,9,11,0.88)' : 'transparent',
      backdropFilter: 'blur(20px) saturate(160%)',
      WebkitBackdropFilter: 'blur(20px) saturate(160%)',
      borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : '1px solid transparent',
      transition: 'background 0.25s ease, border-color 0.25s ease',
    }}>
      <div style={{ maxWidth: 'var(--max-w)', margin: '0 auto', padding: '0 var(--pad)', height: 58, display: 'flex', alignItems: 'center', gap: 14 }}>

        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0, marginRight: 6 }}>
          <div style={{ width: 28, height: 28, borderRadius: 8, background: 'var(--indigo)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, color: 'white', fontWeight: 700, boxShadow: '0 2px 8px rgba(99,102,241,0.5)', letterSpacing: '-0.02em', flexShrink: 0 }}>iw</div>
          <span style={{ fontWeight: 700, fontSize: 16, letterSpacing: '-0.03em', color: 'var(--z-50)' }}>inkwell</span>
        </Link>

        {/* Separator */}
        <div style={{ width: 1, height: 18, background: 'var(--z-800)', flexShrink: 0 }} />

        {/* Nav links */}
        <nav style={{ display: 'flex', gap: 2 }}>
          {[['/', 'Discover'], ...(user ? [['/dashboard', 'Dashboard']] : [])].map(([to, label]) => (
            <Link key={to} to={to} style={{ padding: '5px 10px', borderRadius: 'var(--r-sm)', fontSize: 13, fontWeight: loc.pathname === to ? 500 : 400, color: loc.pathname === to ? 'var(--z-100)' : 'var(--z-500)', background: loc.pathname === to ? 'var(--z-800)' : 'transparent', border: `1px solid ${loc.pathname === to ? 'var(--z-700)' : 'transparent'}`, transition: 'all 0.12s ease', letterSpacing: '-0.01em' }}
              onMouseEnter={e => { if (loc.pathname !== to) { e.currentTarget.style.color = 'var(--z-300)'; e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; }}}
              onMouseLeave={e => { if (loc.pathname !== to) { e.currentTarget.style.color = 'var(--z-500)'; e.currentTarget.style.background = 'transparent'; }}}>
              {label}
            </Link>
          ))}
          {user?.role === 'admin' && (
            <Link to="/admin" style={{ padding: '5px 10px', borderRadius: 'var(--r-sm)', fontSize: 13, fontWeight: 400, color: 'var(--z-500)', transition: 'all 0.12s' }}
              onMouseEnter={e => { e.currentTarget.style.color = 'var(--z-300)'; e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; }}
              onMouseLeave={e => { e.currentTarget.style.color = 'var(--z-500)'; e.currentTarget.style.background = 'transparent'; }}>
              Admin
            </Link>
          )}
        </nav>

        {/* Search */}
        <form onSubmit={go} style={{ flex: 1, maxWidth: 280, marginLeft: 'auto', position: 'relative' }}>
          <svg style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: 'var(--z-600)' }} width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
          <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search..." style={{ height: 34, paddingLeft: 32, paddingRight: 12, borderRadius: 'var(--r-md)', fontSize: 13, background: 'var(--z-900)', border: '1px solid var(--z-800)' }} />
          <kbd style={{ position: 'absolute', right: 8, top: '50%', transform: 'translateY(-50%)', fontSize: 10, color: 'var(--z-600)', background: 'var(--z-800)', border: '1px solid var(--z-700)', borderRadius: 4, padding: '1px 5px', pointerEvents: 'none' }}>⏎</kbd>
        </form>

        {/* Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
          {user ? (
            <>
              <Link to="/create" className="btn btn-primary btn-sm">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M12 5v14M5 12h14"/></svg>
                Write
              </Link>
              <Link to={'/profile/' + user.username} style={{ width: 28, height: 28, borderRadius: '50%', background: 'var(--indigo-dim)', border: '1.5px solid var(--indigo-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, color: 'var(--indigo-300)', overflow: 'hidden', transition: 'all 0.15s', flexShrink: 0 }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--indigo)'; e.currentTarget.style.boxShadow = '0 0 0 3px var(--indigo-dim)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--indigo-border)'; e.currentTarget.style.boxShadow = 'none'; }}>
                {user.avatar ? <img src={user.avatar} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : user.username?.[0]?.toUpperCase()}
              </Link>
              <button onClick={() => { logout(); navigate('/'); }} className="btn btn-ghost btn-sm" style={{ fontSize: 13, padding: '5px 10px' }}>Out</button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-ghost btn-sm">Sign in</Link>
              <Link to="/register" className="btn btn-primary btn-sm">Sign up</Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
