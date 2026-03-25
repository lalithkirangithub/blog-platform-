import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { register } from '../utils/api';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const [form, setForm] = useState({ username: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const { loginUser } = useAuth();
  const navigate = useNavigate();

  const go = async e => {
    e.preventDefault(); setLoading(true);
    try { const r = await register(form); loginUser(r.data.user, r.data.token); toast.success('Welcome to inkwell!'); navigate('/'); }
    catch (err) { toast.error(err.response?.data?.message || 'Registration failed'); }
    finally { setLoading(false); }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24, background: 'var(--z-950)', position: 'relative' }}>
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)', backgroundSize: '48px 48px', pointerEvents: 'none', maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)' }} />
      <div style={{ position: 'absolute', top: '30%', left: '50%', transform: 'translateX(-50%)', width: 500, height: 300, background: 'radial-gradient(ellipse, rgba(99,102,241,0.07), transparent 70%)', pointerEvents: 'none' }} />

      <div style={{ width: '100%', maxWidth: 400, position: 'relative' }} className="anim-fade-up">
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginBottom: 28 }}>
            <div style={{ width: 32, height: 32, borderRadius: 9, background: 'var(--indigo)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, color: 'white', fontWeight: 700, boxShadow: 'var(--s-indigo)' }}>iw</div>
            <span style={{ fontWeight: 700, fontSize: 17, letterSpacing: '-0.03em', color: 'var(--z-50)' }}>inkwell</span>
          </Link>
          <h1 style={{ fontSize: 24, fontWeight: 800, letterSpacing: '-0.03em', marginBottom: 4 }}>Create your account</h1>
          <p style={{ fontSize: 14, color: 'var(--z-600)' }}>Join thousands of writers on inkwell.</p>
        </div>

        <div style={{ background: 'var(--z-900)', border: '1px solid var(--z-800)', borderRadius: 'var(--r-2xl)', padding: '28px 32px', boxShadow: 'var(--s-lg)' }}>
          <form onSubmit={go} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {[{k:'username',l:'Username',p:'johndoe',t:'text'},{k:'email',l:'Email address',p:'you@example.com',t:'email'},{k:'password',l:'Password',p:'Min. 8 characters',t:'password'}].map(f => (
              <div key={f.k}>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: 'var(--z-400)', marginBottom: 5 }}>{f.l}</label>
                <input type={f.t} placeholder={f.p} value={form[f.k]} onChange={e => setForm({...form,[f.k]:e.target.value})} required style={{ height: 40 }} />
              </div>
            ))}
            <button type="submit" disabled={loading} className="btn btn-primary" style={{ width: '100%', height: 40, marginTop: 6, fontSize: 14 }}>
              {loading ? 'Creating account…' : 'Create account →'}
            </button>
          </form>
          <p style={{ textAlign: 'center', marginTop: 18, fontSize: 13, color: 'var(--z-600)' }}>
            Already have an account? <Link to="/login" style={{ color: 'var(--indigo-400)', fontWeight: 500 }}>Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
