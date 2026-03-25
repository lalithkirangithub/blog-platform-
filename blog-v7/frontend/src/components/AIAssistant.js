import React, { useState } from 'react';
import { toast } from 'react-toastify';
import { generateTitles, summarizePost, translatePost } from '../utils/api';

const LANGUAGES = [
  'Hindi', 'Tamil', 'Telugu', 'Kannada', 'Malayalam',
  'French', 'Spanish', 'German', 'Portuguese', 'Arabic',
  'Japanese', 'Chinese', 'Korean', 'Russian', 'Italian'
];

export default function AIAssistant({ title, content, onTitleSelect, onExcerptGenerated, onContentTranslated }) {
  const [tab, setTab] = useState('titles');
  const [topic, setTopic] = useState('');
  const [titles, setTitles] = useState([]);
  const [lang, setLang] = useState('Hindi');
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);

  const genTitles = async () => {
    if (!topic.trim()) { toast.error('Enter a topic first'); return; }
    setLoading(true);
    try {
      const res = await generateTitles({ topic, category: 'General' });
      setTitles(res.data.titles);
      toast.success('Titles generated!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to generate titles');
    } finally { setLoading(false); }
  };

  const genExcerpt = async () => {
    if (!content) { toast.error('Write some content first'); return; }
    setLoading(true);
    try {
      const res = await summarizePost({ content, title });
      onExcerptGenerated(res.data.summary);
      toast.success('Excerpt generated!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to generate excerpt');
    } finally { setLoading(false); }
  };

  const doTranslate = async () => {
    if (!content) { toast.error('Write some content first'); return; }
    setLoading(true);
    try {
      const res = await translatePost({ content, targetLanguage: lang });
      onContentTranslated(res.data.translated);
      toast.success('Translated to ' + lang + '!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Translation failed');
    } finally { setLoading(false); }
  };

  const tabBtn = (t, label) => (
    <button onClick={() => setTab(t)} style={{ padding: '5px 12px', borderRadius: 'var(--r-sm)', border: 'none', cursor: 'pointer', fontFamily: 'var(--sans)', fontWeight: tab === t ? 600 : 400, fontSize: 13, background: tab === t ? 'var(--z-700)' : 'transparent', color: tab === t ? 'var(--z-100)' : 'var(--z-500)', transition: 'all 0.12s' }}>
      {label}
    </button>
  );

  return (
    <div style={{ background: 'var(--z-900)', border: '1px solid var(--z-800)', borderRadius: 'var(--r-xl)', overflow: 'hidden', marginBottom: 4 }}>
      {/* Header toggle */}
      <button onClick={() => setOpen(!open)} style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px', background: 'none', border: 'none', cursor: 'pointer', borderBottom: open ? '1px solid var(--z-800)' : 'none' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ width: 22, height: 22, borderRadius: 6, background: 'var(--indigo-dim)', border: '1px solid var(--indigo-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11 }}>✦</div>
          <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--z-200)', letterSpacing: '-0.01em' }}>AI Writing Assistant</span>
          <span style={{ fontSize: 11, background: 'var(--indigo-dim)', color: 'var(--indigo-400)', border: '1px solid var(--indigo-border)', padding: '1px 7px', borderRadius: 'var(--r-pill)', fontWeight: 600 }}>Groq · Free</span>
        </div>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--z-600)" strokeWidth="2" style={{ transform: open ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }}>
          <polyline points="6 9 12 15 18 9"/>
        </svg>
      </button>

      {open && (
        <div style={{ padding: '16px' }}>
          {/* Tabs */}
          <div style={{ display: 'flex', gap: 2, marginBottom: 16, background: 'var(--z-850)', borderRadius: 'var(--r-sm)', padding: 3 }}>
            {tabBtn('titles', '📝 Title Ideas')}
            {tabBtn('excerpt', '✨ Auto Excerpt')}
            {tabBtn('translate', '🌐 Translate')}
          </div>

          {/* Title Generator */}
          {tab === 'titles' && (
            <div>
              <p style={{ fontSize: 13, color: 'var(--z-600)', marginBottom: 10 }}>Enter a topic and get 5 AI-generated title ideas</p>
              <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
                <input value={topic} onChange={e => setTopic(e.target.value)} onKeyDown={e => e.key === 'Enter' && genTitles()} placeholder="e.g. React hooks, Climate change..." style={{ flex: 1, height: 38, background: 'var(--z-850)', border: '1px solid var(--z-700)', borderRadius: 'var(--r-md)', fontSize: 13 }} />
                <button onClick={genTitles} disabled={loading} className="btn btn-primary btn-sm" style={{ flexShrink: 0 }}>
                  {loading ? '...' : 'Generate'}
                </button>
              </div>
              {titles.length > 0 && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {titles.map((t, i) => (
                    <button key={i} onClick={() => { onTitleSelect(t); toast.success('Title applied!'); setOpen(false); }} style={{ textAlign: 'left', padding: '10px 14px', background: 'var(--z-850)', border: '1px solid var(--z-800)', borderRadius: 'var(--r-md)', cursor: 'pointer', fontSize: 13, color: 'var(--z-300)', transition: 'all 0.12s', display: 'flex', alignItems: 'center', gap: 8 }}
                      onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--indigo)'; e.currentTarget.style.color = 'var(--z-100)'; e.currentTarget.style.background = 'var(--indigo-dim)'; }}
                      onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--z-800)'; e.currentTarget.style.color = 'var(--z-300)'; e.currentTarget.style.background = 'var(--z-850)'; }}>
                      <span style={{ fontSize: 11, color: 'var(--z-600)', fontWeight: 600, flexShrink: 0 }}>{i + 1}</span>
                      {t}
                      <svg style={{ marginLeft: 'auto', flexShrink: 0 }} width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Excerpt Generator */}
          {tab === 'excerpt' && (
            <div>
              <p style={{ fontSize: 13, color: 'var(--z-600)', marginBottom: 14 }}>
                Automatically generate a compelling excerpt from your post content using AI.
              </p>
              <button onClick={genExcerpt} disabled={loading || !content} className="btn btn-primary btn-sm" style={{ width: '100%', height: 38 }}>
                {loading ? '⏳ Generating...' : '✨ Generate excerpt from content'}
              </button>
              {!content && <p style={{ fontSize: 12, color: 'var(--z-700)', marginTop: 8 }}>Write some content first to generate an excerpt.</p>}
            </div>
          )}

          {/* Translator */}
          {tab === 'translate' && (
            <div>
              <p style={{ fontSize: 13, color: 'var(--z-600)', marginBottom: 12 }}>Translate your post content to another language while keeping Markdown formatting.</p>
              <div style={{ display: 'flex', gap: 8 }}>
                <select value={lang} onChange={e => setLang(e.target.value)} style={{ flex: 1, height: 38, background: 'var(--z-850)', border: '1px solid var(--z-700)', borderRadius: 'var(--r-md)', fontSize: 13 }}>
                  {LANGUAGES.map(l => <option key={l}>{l}</option>)}
                </select>
                <button onClick={doTranslate} disabled={loading || !content} className="btn btn-primary btn-sm" style={{ flexShrink: 0 }}>
                  {loading ? '...' : '🌐 Translate'}
                </button>
              </div>
              {!content && <p style={{ fontSize: 12, color: 'var(--z-700)', marginTop: 8 }}>Write some content first to translate.</p>}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
