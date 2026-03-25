import React, { useState } from 'react';
import AIAssistant from './AIAssistant';
import { useAuth } from '../context/AuthContext';

const CATS = ['Technology','Lifestyle','Travel','Food','Health','Business','Education','Entertainment','General'];

export default function PostForm({ onSubmit, loading, initial = {} }) {
  const { user } = useAuth();
  const [form, setForm] = useState({ title:initial.title||'', content:initial.content||'', excerpt:initial.excerpt||'', coverImage:initial.coverImage||'', category:initial.category||'General', tags:initial.tags?.join(', ')||'', status:initial.status||'published' });
  const set = e => setForm({...form, [e.target.name]: e.target.value});
  const sub = e => { e.preventDefault(); onSubmit({...form, tags:form.tags.split(',').map(t=>t.trim()).filter(Boolean)}); };

  const lbl = { display:'block', fontSize:13, fontWeight:500, color:'var(--z-400)', marginBottom:5 };
  const fld = { background:'var(--z-900)', border:'1px solid var(--z-800)', borderRadius:'var(--r-md)' };

  return (
    <form onSubmit={sub} style={{ display:'flex', flexDirection:'column', gap:18 }}>
      {user && <AIAssistant title={form.title} content={form.content} onTitleSelect={t => setForm({...form,title:t})} onExcerptGenerated={e => setForm({...form,excerpt:e})} onContentTranslated={c => setForm({...form,content:c})} />}

      <div>
        <label style={lbl}>Title *</label>
        <input name="title" value={form.title} onChange={set} placeholder="Write a great title..." required style={{...fld, fontSize:20, fontWeight:700, letterSpacing:'-0.02em', padding:'12px 16px', height:'auto'}} />
      </div>

      <div>
        <label style={lbl}>Cover image URL</label>
        <input name="coverImage" value={form.coverImage} onChange={set} placeholder="https://..." style={fld} />
        {form.coverImage && (
          <div style={{ marginTop:8, height:160, borderRadius:'var(--r-lg)', overflow:'hidden', border:'1px solid var(--z-800)' }}>
            <img src={form.coverImage} alt="" style={{ width:'100%', height:'100%', objectFit:'cover' }} onError={e=>e.target.style.display='none'} />
          </div>
        )}
      </div>

      <div>
        <label style={lbl}>Content * <span style={{color:'var(--z-700)',fontSize:12,fontWeight:400}}>— Markdown supported</span></label>
        <textarea name="content" value={form.content} onChange={set} placeholder="# Begin your story..." required rows={20} style={{...fld, fontFamily:'var(--mono)', fontSize:13, lineHeight:1.8, resize:'vertical', padding:'12px 16px'}} />
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12 }}>
        <div>
          <label style={lbl}>Category</label>
          <select name="category" value={form.category} onChange={set} style={{...fld, cursor:'pointer'}}>{CATS.map(c=><option key={c}>{c}</option>)}</select>
        </div>
        <div>
          <label style={lbl}>Status</label>
          <select name="status" value={form.status} onChange={set} style={{...fld, cursor:'pointer'}}>
            <option value="published">Published</option>
            <option value="draft">Draft</option>
          </select>
        </div>
      </div>

      <div>
        <label style={lbl}>Tags <span style={{color:'var(--z-700)',fontSize:12,fontWeight:400}}>— comma separated</span></label>
        <input name="tags" value={form.tags} onChange={set} placeholder="react, design, tutorial..." style={fld} />
        {form.tags && (
          <div style={{ display:'flex', gap:4, marginTop:8, flexWrap:'wrap' }}>
            {form.tags.split(',').map(t=>t.trim()).filter(Boolean).map((t,i) => (
              <span key={i} className="chip">#{t}</span>
            ))}
          </div>
        )}
      </div>

      <div>
        <label style={lbl}>Excerpt <span style={{color:'var(--z-700)',fontSize:12,fontWeight:400}}>— or generate with AI</span></label>
        <textarea name="excerpt" value={form.excerpt} onChange={set} placeholder="A short summary that draws readers in…" rows={2} style={{...fld, resize:'vertical'}} />
      </div>

      <div style={{ paddingTop:8, borderTop:'1px solid var(--z-800)' }}>
        <button type="submit" disabled={loading} className="btn btn-primary btn-lg" style={{ width:'100%', height:44, borderRadius:'var(--r-lg)' }}>
          {loading ? 'Publishing…' : 'Publish story →'}
        </button>
      </div>
    </form>
  );
}
