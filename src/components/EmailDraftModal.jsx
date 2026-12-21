import { useMemo, useState } from 'react';
import { Check, Copy, X } from 'lucide-react';

export default function EmailDraftModal({ application, onClose }) {
  const subject = `Following up on my application for ${application.role}`;
  const initial = useMemo(() => `Hello,

I hope you are doing well. I am writing to follow up on my application for the ${application.role} position at ${application.company}, submitted on ${new Date(application.appliedAt).toLocaleDateString()}.

I remain very interested in the opportunity and would appreciate any update you can share about the application process.

Thank you for your time and consideration.

Best regards`, [application]);
  const [body, setBody] = useState(initial);
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await navigator.clipboard.writeText(`Subject: ${subject}\n\n${body}`);
    setCopied(true);
  };
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(application.contactEmail || '')}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  return (
    <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <section className="modal-card email-modal">
        <div className="modal-heading"><div><span className="eyebrow">FOLLOW-UP ASSISTANT</span><h2>Email draft</h2></div><button className="icon-button" onClick={onClose}><X size={20} /></button></div>
        <p className="muted">Review and edit this message before sending. ApplyWise never sends it automatically.</p>
        <label>To (optional)<input value={application.contactEmail || ''} readOnly placeholder="Add a recruiter email in Edit application" /></label>
        <label>Subject<input value={subject} readOnly /></label>
        <label>Message<textarea rows="12" value={body} onChange={(e) => setBody(e.target.value)} /></label>
        <div className="form-actions"><button className="button-secondary" onClick={copy}><Copy size={16} /> {copied ? 'Copied' : 'Copy draft'}</button><a className="button-primary link-button" href={gmailUrl} target="_blank" rel="noreferrer">Open Gmail compose</a></div>
        {copied && <p className="success-hint"><Check size={15} /> Draft copied to clipboard.</p>}
      </section>
    </div>
  );
}
