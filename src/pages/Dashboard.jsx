import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, BriefcaseBusiness, CalendarClock, CheckCircle2, CircleAlert, Plus, Send, Trophy } from 'lucide-react';
import api from '../services/api';

const moneyless = (n) => String(n ?? 0);
export default function Dashboard() {
  const [summary,setSummary] = useState(null); const [recent,setRecent] = useState([]);
  const [error,setError] = useState(''); const [loading,setLoading] = useState(true);
  useEffect(() => {
    Promise.all([api.get('/dashboard/summary'),api.get('/applications')])
      .then(([s,a]) => { setSummary(s.data); setRecent(a.data.applications.slice(0,5)); })
      .catch(err => setError(err.response?.data?.error || 'Could not load your dashboard.'))
      .finally(()=>setLoading(false));
  },[]);
  const c = summary?.counts;
  return <div className="page-wrap"><header className="topbar"><div><span className="eyebrow">OVERVIEW</span><h1>Your dashboard</h1><p className="muted">A little progress, every day.</p></div><Link className="button-primary" to="/applications?new=1"><Plus size={17}/> Add application</Link></header>
    {error && <div className="alert-error">{error}</div>}{loading ? <div className="loading-card">Loading your workspace…</div> : <>
    <section className="stats-grid"><Stat icon={<BriefcaseBusiness/>} label="Total applications" value={moneyless(c?.total)} tone="violet"/><Stat icon={<CalendarClock/>} label="In progress" value={moneyless((c?.applied||0)+(c?.assessment||0)+(c?.interview||0))} tone="blue"/><Stat icon={<Trophy/>} label="Offers received" value={moneyless(c?.offer)} tone="green"/><Stat icon={<CircleAlert/>} label="Follow-ups due" value={moneyless(summary?.followUps?.length)} tone="orange"/></section>
    <div className="dashboard-columns"><section className="content-card"><div className="section-heading"><div><span className="eyebrow">YOUR PIPELINE</span><h2>Recent applications</h2></div><Link to="/applications" className="text-link">View all <ArrowUpRight size={15}/></Link></div>{recent.length ? <div className="recent-list">{recent.map(app=><div className="recent-row" key={app._id}><div className="company-avatar">{app.company.slice(0,1).toUpperCase()}</div><div className="recent-info"><b>{app.role}</b><span>{app.company} · {app.location || app.jobType}</span></div><Status status={app.status}/><small>{new Date(app.appliedAt).toLocaleDateString()}</small></div>)}</div>:<div className="empty-state"><div className="empty-icon"><BriefcaseBusiness size={23}/></div><h3>Your next opportunity starts here</h3><p>Add your first application to start building your pipeline.</p><Link className="button-primary" to="/applications?new=1"><Plus size={16}/> Add first application</Link></div>}</section>
    <section className="content-card followup-card"><div className="section-heading"><div><span className="eyebrow">STAY ON TRACK</span><h2>Follow-ups due</h2></div><span className="count-pill">{summary?.followUps?.length || 0}</span></div>{summary?.followUps?.length ? <div className="followup-list">{summary.followUps.slice(0,5).map(app=><div className="followup-item" key={app._id}><div className="followup-symbol"><Send size={16}/></div><div><b>{app.company}</b><span>{app.role}</span><small>Due {new Date(app.followUp.dueAt).toLocaleDateString()}</small></div></div>)}</div>:<div className="calm-empty"><CheckCircle2 size={24}/><b>You're all caught up</b><span>No follow-ups are due right now.</span></div>}</section></div>
    <section className="pipeline-strip"><div><span className="eyebrow">APPLICATION STATUS</span><h2>Where things stand</h2></div>{[['Applied',c?.applied,'dot-applied'],['Assessment',c?.assessment,'dot-assessment'],['Interview',c?.interview,'dot-interview'],['Offer',c?.offer,'dot-offer'],['Rejected',c?.rejected,'dot-rejected']].map(([label,n,tone])=><div className="pipeline-stat" key={label}><span className={`status-dot ${tone}`}></span><span>{label}</span><b>{n||0}</b></div>)}</section>
    </>}</div>;
}
function Stat({icon,label,value,tone}) { return <div className="stat-card"><div className={`stat-icon ${tone}`}>{icon}</div><span>{label}</span><strong>{value}</strong></div>; }
function Status({status}) { return <span className={`status-badge status-${status.toLowerCase()}`}>{status}</span>; }
