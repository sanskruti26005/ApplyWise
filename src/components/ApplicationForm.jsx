import { useEffect, useState } from 'react';
import { X } from 'lucide-react';

const blank = {
  company: '', role: '', location: '', jobType: 'Internship', jobUrl: '',
  status: 'Applied', appliedAt: new Date().toISOString().slice(0, 10),
  followUpDays: 7, contactEmail: '', notes: ''
};

export default function ApplicationForm({ initialValue, onClose, onSave, saving }) {
  const [form, setForm] = useState(blank);
  const [error, setError] = useState('');

  useEffect(() => {
    if (initialValue) {
      setForm({
        ...blank, ...initialValue,
        appliedAt: new Date(initialValue.appliedAt).toISOString().slice(0, 10),
        followUpDays: initialValue.followUpDays ?? 7
      });
    } else setForm(blank);
  }, [initialValue]);

  const change = (event) => setForm((old) => ({ ...old, [event.target.name]: event.target.value }));

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    if (!form.company.trim() || !form.role.trim()) {
      setError('Company and role are required.');
      return;
    }
    try {
      await onSave({ ...form, followUpDays: Number(form.followUpDays), appliedAt: new Date(`${form.appliedAt}T12:00:00`).toISOString() });
    } catch (err) {
      setError(err.response?.data?.error || 'Could not save this application.');
    }
  };

  return (
    <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <section className="modal-card">
        <div className="modal-heading"><div><span className="eyebrow">{initialValue ? 'UPDATE RECORD' : 'NEW OPPORTUNITY'}</span><h2>{initialValue ? 'Edit application' : 'Add application'}</h2></div><button className="icon-button" onClick={onClose} aria-label="Close"><X size={20} /></button></div>
        {error && <div className="alert-error">{error}</div>}
        <form onSubmit={submit} className="form-grid">
          <label>Company name *<input name="company" value={form.company} onChange={change} maxLength="100" required placeholder="e.g. Acme Technologies" /></label>
          <label>Job title *<input name="role" value={form.role} onChange={change} maxLength="100" required placeholder="e.g. Software Engineer Intern" /></label>
          <label>Location<input name="location" value={form.location} onChange={change} placeholder="Remote / Pune" /></label>
          <label>Job type<select name="jobType" value={form.jobType} onChange={change}>{['Full-time','Part-time','Internship','Contract','Other'].map(x => <option key={x}>{x}</option>)}</select></label>
          <label>Status<select name="status" value={form.status} onChange={change}>{['Applied','Assessment','Interview','Offer','Rejected'].map(x => <option key={x}>{x}</option>)}</select></label>
          <label>Application date<input type="date" name="appliedAt" value={form.appliedAt} onChange={change} required /></label>
          <label>Follow up after (days)<input type="number" min="1" max="90" name="followUpDays" value={form.followUpDays} onChange={change} required /></label>
          <label>Recruiter email (optional)<input type="email" name="contactEmail" value={form.contactEmail} onChange={change} placeholder="recruiter@company.com" /></label>
          <label className="full-field">Job posting URL<input type="url" name="jobUrl" value={form.jobUrl} onChange={change} placeholder="https://…" /></label>
          <label className="full-field">Interview / application notes<textarea name="notes" value={form.notes} onChange={change} rows="4" maxLength="5000" placeholder="Interview rounds, preparation topics, recruiter details…" /></label>
          <div className="form-actions full-field"><button type="button" className="button-secondary" onClick={onClose}>Cancel</button><button className="button-primary" disabled={saving}>{saving ? 'Saving…' : initialValue ? 'Save changes' : 'Add application'}</button></div>
        </form>
      </section>
    </div>
  );
}
