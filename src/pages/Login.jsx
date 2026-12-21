import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, BriefcaseBusiness } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const submit = async (e) => {
    e.preventDefault(); setError(''); setLoading(true);
    try { await login(form.email, form.password); navigate('/dashboard', { replace: true }); }
    catch (err) { setError(err.response?.data?.error || 'Unable to sign in. Please try again.'); }
    finally { setLoading(false); }
  };
  return (
    <div className="auth-layout">
      <section className="auth-story"><div className="brand brand-light"><span className="brand-mark">A</span><span>ApplyWise</span></div><div className="story-copy"><span className="eyebrow light-eyebrow">YOUR CAREER, ORGANIZED</span><h1>Make your next move<br /><em>with confidence.</em></h1><p>One calm workspace for every application, follow-up, and opportunity.</p><div className="story-points"><span>01 <b>Track every opportunity</b></span><span>02 <b>Never miss a follow-up</b></span><span>03 <b>Prepare for what’s next</b></span></div></div><div className="story-footer">A clearer way to navigate your job search.</div></section>
      <section className="auth-panel"><div className="auth-box"><div className="mobile-brand"><span className="brand-mark">A</span> ApplyWise</div><div className="auth-icon"><BriefcaseBusiness size={21} /></div><span className="eyebrow">WELCOME BACK</span><h2>Sign in to your workspace</h2><p className="muted">Pick up where your job search left off.</p>{error && <div className="alert-error">{error}</div>}<form onSubmit={submit}><label>Email address<input type="email" value={form.email} onChange={(e) => setForm({...form,email:e.target.value})} placeholder="you@example.com" required autoComplete="email" /></label><label>Password<input type="password" value={form.password} onChange={(e) => setForm({...form,password:e.target.value})} placeholder="Enter your password" required autoComplete="current-password" /></label><button className="button-primary auth-submit" disabled={loading}>{loading ? 'Signing in…' : 'Sign in'} <ArrowRight size={17} /></button></form><p className="auth-switch">New to ApplyWise? <Link to="/register">Create an account</Link></p></div></section>
    </div>
  );
}
