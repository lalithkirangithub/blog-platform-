import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { getAdminStats, getAdminUsers, getAdminPosts, getAdminComments, updateUserRole, adminDeleteUser, adminDeletePost, adminDeleteComment } from '../utils/api';
import { useAuth } from '../context/AuthContext';
import { formatDistanceToNow } from 'date-fns';
export default function AdminDashboard() {
  const { user } = useAuth(); const navigate = useNavigate();
  const [tab, setTab] = useState('stats');
  const [stats, setStats] = useState(null); const [users, setUsers] = useState([]); const [posts, setPosts] = useState([]); const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => { if (!user || user.role !== 'admin') { navigate('/'); return; } Promise.all([getAdminStats(), getAdminUsers(), getAdminPosts(), getAdminComments()]).then(([s,u,p,c]) => { setStats(s.data); setUsers(u.data.users); setPosts(p.data.posts); setComments(c.data.comments); }).catch(() => toast.error('Failed')).finally(() => setLoading(false)); }, [user, navigate]);
  const delUser = async id => { if (!window.confirm('Delete user?')) return; try { await adminDeleteUser(id); setUsers(users.filter(u => u.id !== id)); toast.success('Deleted'); } catch { toast.error('Failed'); } };
  const delPost = async id => { if (!window.confirm('Delete post?')) return; try { await adminDeletePost(id); setPosts(posts.filter(p => p.id !== id)); toast.success('Deleted'); } catch { toast.error('Failed'); } };
  const delComment = async id => { if (!window.confirm('Delete comment?')) return; try { await adminDeleteComment(id); setComments(comments.filter(c => c.id !== id)); toast.success('Deleted'); } catch { toast.error('Failed'); } };
  const tabs = [['stats','Stats'],['users','Users'],['posts','Posts'],['comments','Comments']];
  const th = { padding:'10px 14px', textAlign:'left', fontSize:12, fontWeight:600, color:'var(--t-4)', letterSpacing:'0.03em', textTransform:'uppercase', borderBottom:'1px solid var(--line)', background:'var(--bg-1)' };
  const td = { padding:'12px 14px', fontSize:13, color:'var(--t-3)', borderBottom:'1px solid var(--line)' };
  if (loading) return <div className="spinner" />;
  return (
    <div style={{ maxWidth:'var(--max-w)', margin:'0 auto', padding:'44px var(--pad)' }}>
      <h1 style={{ fontSize:26, fontWeight:700, letterSpacing:'-0.03em', marginBottom:4, color:'var(--t-1)' }}>Admin</h1>
      <p style={{ fontSize:14, color:'var(--t-4)', marginBottom:28 }}>Manage platform content and users</p>
      <div style={{ display:'flex', gap:4, marginBottom:24, borderBottom:'1px solid var(--line)', paddingBottom:12 }}>
        {tabs.map(([v,l]) => (<button key={v} onClick={() => setTab(v)} style={{ padding:'6px 14px', borderRadius:'var(--r-sm)', border:tab===v?'1px solid var(--line-2)':'1px solid transparent', cursor:'pointer', fontFamily:'var(--sans)', fontWeight:tab===v?500:400, fontSize:13, background:tab===v?'var(--bg-3)':'transparent', color:tab===v?'var(--t-1)':'var(--t-4)', transition:'all 0.15s' }}>{l}</button>))}
      </div>
      {tab === 'stats' && stats && (
        <div>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(5,1fr)', gap:10, marginBottom:28 }}>
            {[['Users',stats.totalUsers,'var(--p-light)','var(--p-dim)'],['Posts',stats.totalPosts,'var(--cyan)','var(--cyan-dim)'],['Published',stats.publishedPosts,'var(--green)','var(--green-dim)'],['Drafts',stats.draftPosts,'var(--yellow)','var(--yellow-dim)'],['Comments',stats.totalComments,'var(--pink)','var(--pink-dim)']].map(([l,v,c,b]) => (
              <div key={l} style={{ background:b, border:'1px solid '+c+'28', borderRadius:'var(--r-lg)', padding:'14px 16px' }}>
                <div style={{ fontSize:24, fontWeight:700, letterSpacing:'-0.04em', color:c, lineHeight:1, marginBottom:5 }}>{v}</div>
                <div style={{ fontSize:12, color:'var(--t-5)' }}>{l}</div>
              </div>
            ))}
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16 }}>
            {[['Recent Users', stats.recentUsers.map(u => ({ primary:u.username, secondary:u.role }))],['Recent Posts', stats.recentPosts.map(p => ({ primary:p.title, secondary:p.author?.username }))]].map(([title, items]) => (
              <div key={title} style={{ background:'var(--bg-2)', border:'1px solid var(--line)', borderRadius:'var(--r-xl)', padding:'20px' }}>
                <h3 style={{ fontSize:14, fontWeight:600, marginBottom:14, color:'var(--t-2)', letterSpacing:'-0.01em' }}>{title}</h3>
                {items.map((item, i) => (<div key={i} style={{ display:'flex', justifyContent:'space-between', padding:'8px 0', borderBottom: i < items.length-1 ? '1px solid var(--line)' : 'none' }}><span style={{ fontSize:13, color:'var(--t-2)' }}>{item.primary}</span><span style={{ fontSize:12, color:'var(--t-5)' }}>{item.secondary}</span></div>))}
              </div>
            ))}
          </div>
        </div>
      )}
      {tab === 'users' && (
        <div style={{ background:'var(--bg-2)', border:'1px solid var(--line)', borderRadius:'var(--r-xl)', overflow:'hidden' }}>
          <table style={{ width:'100%', borderCollapse:'collapse' }}>
            <thead><tr>{['Username','Email','Role','Joined',''].map(h => <th key={h} style={th}>{h}</th>)}</tr></thead>
            <tbody>{users.map(u => (<tr key={u.id}><td style={td}><span style={{ fontWeight:500, color:'var(--t-1)' }}>{u.username}</span></td><td style={td}>{u.email}</td><td style={td}><select value={u.role} onChange={e => updateUserRole(u.id, e.target.value).then(() => { setUsers(users.map(x => x.id===u.id?{...x,role:e.target.value}:x)); toast.success('Updated'); })} style={{ background:'var(--bg-3)', border:'1px solid var(--line)', padding:'4px 8px', borderRadius:'var(--r-xs)', fontSize:12, color:'var(--t-2)', cursor:'pointer' }}><option value="user">user</option><option value="admin">admin</option></select></td><td style={td}>{formatDistanceToNow(new Date(u.createdAt), { addSuffix:true })}</td><td style={td}><button onClick={() => delUser(u.id)} className="btn btn-danger btn-sm">Delete</button></td></tr>))}</tbody>
          </table>
        </div>
      )}
      {tab === 'posts' && (
        <div style={{ background:'var(--bg-2)', border:'1px solid var(--line)', borderRadius:'var(--r-xl)', overflow:'hidden' }}>
          <table style={{ width:'100%', borderCollapse:'collapse' }}>
            <thead><tr>{['Title','Author','Category','Status',''].map(h => <th key={h} style={th}>{h}</th>)}</tr></thead>
            <tbody>{posts.map(p => (<tr key={p.id}><td style={td}><span style={{ fontWeight:500, color:'var(--t-1)', display:'-webkit-box', WebkitLineClamp:1, WebkitBoxOrient:'vertical', overflow:'hidden', maxWidth:240 }}>{p.title}</span></td><td style={td}>{p.author?.username}</td><td style={td}>{p.category}</td><td style={td}><span style={{ fontSize:11, fontWeight:600, color:p.status==='published'?'var(--green)':'var(--yellow)', letterSpacing:'0.04em', textTransform:'uppercase' }}>{p.status}</span></td><td style={td}><button onClick={() => delPost(p.id)} className="btn btn-danger btn-sm">Delete</button></td></tr>))}</tbody>
          </table>
        </div>
      )}
      {tab === 'comments' && (
        <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
          {comments.map(c => (<div key={c.id} style={{ background:'var(--bg-2)', border:'1px solid var(--line)', borderRadius:'var(--r-lg)', padding:'12px 16px', display:'flex', justifyContent:'space-between', alignItems:'flex-start', gap:12 }}>
            <div><span style={{ fontSize:13, fontWeight:500, color:'var(--t-2)' }}>{c.author?.username}</span><span style={{ fontSize:12, color:'var(--t-5)', marginLeft:8 }}>{formatDistanceToNow(new Date(c.createdAt), { addSuffix:true })}</span><p style={{ fontSize:13, color:'var(--t-4)', marginTop:4, lineHeight:1.5 }}>{c.content}</p></div>
            <button onClick={() => delComment(c.id)} className="btn btn-danger btn-sm" style={{ flexShrink:0 }}>Delete</button>
          </div>))}
        </div>
      )}
    </div>
  );
}
