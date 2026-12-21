import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const { register } = useAuth(); const navigate = useNavigate();
  const [form,setForm] = useState({name:'',email:'',password:'',confirmPassword:''});
  const [error,setError] = useState(''); const [loading,setLoading] = useState(false);
  const submit = async (e) => {
    e.preventDefault(); setError('');
    if(form.password.length < 8 || form.password.length > 72) return setError('Password must be between 8 and 72 characters.');
    if(form.password !== form.confirmPassword) return setError('Passwords do not match.');
    setLoading(true);
    try { await register(form.name,form.email,form.password); navigate('/dashboard',{replace:true}); }
    catch(err) { setError(err.response?.data?.error || 'Unable to create your account.'); }
    finally { setLoading(false); }
  };
  return <div className="auth-layout"><section className="auth-story"><div className="brand brand-light"><span className="brand-mark">A</span><span>ApplyWise</span></div><div className="story-copy"><span className="eyebrow light-eyebrow">A MORE INTENTIONAL SEARCH</span><h1>Your next chapter<br /><em>starts here.</em></h1><p>Bring structure to the search, so you can focus on finding the right opportunity.</p><div className="story-points"><span>01 <b>All your applications in one place</b></span><span>02 <b>Follow-ups on your schedule</b></span><span>03 <b>Notes ready when you need them</b></span></div></div><div className="story-footer">Small steps. Clear progress.</div></section><section className="auth-panel"><div className="auth-box"><div className="mobile-brand"><span className="brand-mark">A</span> ApplyWise</div><div className="auth-icon">✦</div><span className="eyebrow">GET STARTED</span><h2>Create your account</h2><p className="muted">Set up your personal job-search workspace.</p>{error && <div className="alert-error">{error}</div>}<form onSubmit={submit}><label>Full name<input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Your name" minLength="2" maxLength="50" required autoComplete="name" /></label><label>Email address<input type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="you@example.com" required autoComplete="email" /></label><label>Password<input type="password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} placeholder="At least 8 characters" minLength="8" maxLength="72" required autoComplete="new-password" /></label><label>Confirm password<input type="password" value={form.confirmPassword} onChange={e=>setForm({...form,confirmPassword:e.target.value})} placeholder="Re-enter password" required autoComplete="new-password" /></label><button className="button-primary auth-submit" disabled={loading}>{loading?'Creating account…':'Create account'} <ArrowRight size={17}/></button></form><p className="auth-switch">Already have an account? <Link to="/login">Sign in</Link></p></div></section></div>;
}
