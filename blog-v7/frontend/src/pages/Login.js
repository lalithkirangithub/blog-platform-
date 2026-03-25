import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { login } from '../utils/api';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [show, setShow] = useState(false);
  const { loginUser } = useAuth();
  const navigate = useNavigate();

  const go = async e => {
    e.preventDefault(); setLoading(true);
    try { const r = await login(form); loginUser(r.data.user, r.data.token); toast.success('Welcome back!'); navigate('/'); }
    catch (err) { toast.error(err.response?.data?.message || 'Invalid credentials'); }
    finally { setLoading(false); }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'grid', gridTemplateColumns: '1fr 1fr' }}>

      {/* Left — brand panel */}
      <div style={{ background: 'var(--z-900)', borderRight: '1px solid var(--z-800)', position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column', padding: '48px 56px' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,255,255,0.018) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.018) 1px, transparent 1px)', backgroundSize: '40px 40px', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: '20%', left: '20%', width: 360, height: 360, background: 'radial-gradient(circle, rgba(99,102,241,0.1), transparent 70%)', pointerEvents: 'none' }} />

        <div style={{ position: 'relative' }}>
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 64 }}>
            <div style={{ width: 28, height: 28, borderRadius: 8, background: 'var(--indigo)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, color: 'white', fontWeight: 700 }}>iw</div>
            <span style={{ fontWeight: 700, fontSize: 16, letterSpacing: '-0.03em', color: 'var(--z-50)' }}>inkwell</span>
          </Link>

          <blockquote style={{ fontFamily: 'var(--serif)', fontStyle: 'italic', fontSize: 24, lineHeight: 1.55, color: 'var(--z-300)', letterSpacing: 0, marginBottom: 24, maxWidth: 380 }}>
            "The first draft of anything is garbage. But you have to start."
          </blockquote>
          <cite style={{ fontSize: 13, color: 'var(--z-600)', fontStyle: 'normal' }}>— Ernest Hemingway</cite>

          <div style={{ marginTop: 56, display: 'flex', flexDirection: 'column', gap: 12 }}>
            {['Write & publish stories', 'AI title and excerpt generator', 'Comment, like, and connect', 'Admin dashboard & analytics'].map(f => (
              <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 14, color: 'var(--z-500)' }}>
                <div style={{ width: 18, height: 18, borderRadius: 5, background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
                </div>
                {f}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right — form */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '48px 40px', background: 'var(--z-950)' }}>
        <div style={{ width: '100%', maxWidth: 360 }} className="anim-fade-up">
          <h1 style={{ fontSize: 24, fontWeight: 800, letterSpacing: '-0.03em', marginBottom: 4 }}>Sign in</h1>
          <p style={{ fontSize: 14, color: 'var(--z-600)', marginBottom: 28 }}>Welcome back to inkwell.</p>

          <form onSubmit={go} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: 'var(--z-400)', marginBottom: 5 }}>Email</label>
              <input type="email" placeholder="you@example.com" value={form.email} onChange={e => setForm({...form, email: e.target.value})} required style={{ height: 40 }} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: 'var(--z-400)', marginBottom: 5 }}>Password</label>
              <div style={{ position: 'relative' }}>
                <input type={show ? 'text' : 'password'} placeholder="••••••••" value={form.password} onChange={e => setForm({...form, password: e.target.value})} required style={{ height: 40, paddingRight: 40 }} />
                <button type="button" onClick={() => setShow(!show)} style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--z-600)', fontSize: 13, padding: 2 }}>
                  {show ? '🙈' : '👁'}
                </button>
              </div>
            </div>
            <button type="submit" disabled={loading} className="btn btn-primary" style={{ width: '100%', height: 40, marginTop: 4, fontSize: 14 }}>
              {loading ? 'Signing in…' : 'Continue →'}
            </button>
          </form>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '20px 0' }}>
            <div style={{ flex: 1, height: 1, background: 'var(--z-800)' }} />
            <span style={{ fontSize: 12, color: 'var(--z-700)' }}>or</span>
            <div style={{ flex: 1, height: 1, background: 'var(--z-800)' }} />
          </div>

          <p style={{ textAlign: 'center', fontSize: 13, color: 'var(--z-600)' }}>
            New to inkwell? <Link to="/register" style={{ color: 'var(--indigo-400)', fontWeight: 500 }}>Create an account</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
