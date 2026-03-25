import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer style={{ borderTop: '1px solid var(--z-800)', background: 'var(--z-900)', marginTop: 80 }}>
      <div style={{ maxWidth: 'var(--max-w)', margin: '0 auto', padding: '40px var(--pad) 32px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: 40, marginBottom: 40 }}>
          <div>
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 12 }}>
              <div style={{ width: 24, height: 24, borderRadius: 6, background: 'var(--indigo)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, color: 'white', fontWeight: 700 }}>iw</div>
              <span style={{ fontWeight: 700, fontSize: 15, letterSpacing: '-0.03em', color: 'var(--z-50)' }}>inkwell</span>
            </Link>
            <p style={{ fontSize: 13, color: 'var(--z-600)', lineHeight: 1.65, maxWidth: 260 }}>A modern home for writers and readers. Share ideas that matter.</p>
          </div>
          {[['Product', [['/', 'Discover'], ['/create', 'Write'], ['/login', 'Sign in'], ['/register', 'Join free']]], ['Topics', [['/', 'Technology'], ['/', 'Lifestyle'], ['/', 'Design'], ['/', 'Business']]]].map(([title, links]) => (
            <div key={title}>
              <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--z-500)', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 14 }}>{title}</div>
              {links.map(([to, label]) => (
                <Link key={label} to={to} style={{ display: 'block', fontSize: 13, color: 'var(--z-600)', marginBottom: 9, transition: 'color 0.12s', letterSpacing: '-0.01em' }}
                  onMouseEnter={e => e.currentTarget.style.color = 'var(--z-300)'}
                  onMouseLeave={e => e.currentTarget.style.color = 'var(--z-600)'}>{label}</Link>
              ))}
            </div>
          ))}
        </div>
        <div style={{ borderTop: '1px solid var(--z-800)', paddingTop: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
          <span style={{ fontSize: 12, color: 'var(--z-700)' }}>© 2024 inkwell. All rights reserved.</span>
          <span style={{ fontSize: 12, color: 'var(--z-700)' }}>PERN Stack + AI · Built with care</span>
        </div>
      </div>
    </footer>
  );
}
