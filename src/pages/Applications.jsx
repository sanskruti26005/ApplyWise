import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { BriefcaseBusiness, CalendarDays, Check, Edit3, ExternalLink, FileText, Mail, Plus, Search, Trash2 } from 'lucide-react';
import api from '../services/api';
import ApplicationForm from '../components/ApplicationForm';
import EmailDraftModal from '../components/EmailDraftModal';

const statusOptions = ['All statuses', 'Applied', 'Assessment', 'Interview', 'Offer', 'Rejected'];

function formatDate(value) {
  return value ? new Date(value).toLocaleDateString() : 'Not available';
}

function contactedToday(value) {
  if (!value) return false;

  const last = new Date(value);
  const today = new Date();

  return last.getFullYear() === today.getFullYear()
    && last.getMonth() === today.getMonth()
    && last.getDate() === today.getDate();
}

export default function Applications() {
  const [params, setParams] = useSearchParams();
  const [apps, setApps] = useState([]);
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('All statuses');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [formOpen, setFormOpen] = useState(params.get('new') === '1');
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);
  const [emailApp, setEmailApp] = useState(null);
  const [contactingId, setContactingId] = useState(null);

  const load = async () => {
    setLoading(true);

    try {
      const { data } = await api.get('/applications');
      setApps(data.applications);
      setError('');
    } catch (err) {
      setError(err.response?.data?.error || 'Could not load applications.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  useEffect(() => {
    if (params.get('new') === '1') {
      setFormOpen(true);
      setParams({}, { replace: true });
    }
  }, [params, setParams]);

  const visible = useMemo(
    () => apps.filter(
      (a) =>
        (status === 'All statuses' || a.status === status)
        && `${a.company} ${a.role} ${a.location}`.toLowerCase().includes(query.toLowerCase())
    ),
    [apps, status, query]
  );

  const save = async (payload) => {
    setSaving(true);

    try {
      if (editing) {
        await api.put(`/applications/${editing._id}`, payload);
      } else {
        await api.post('/applications', payload);
      }

      setFormOpen(false);
      setEditing(null);
      await load();
    } finally {
      setSaving(false);
    }
  };

  const remove = async (app) => {
    if (!window.confirm(`Delete the application for ${app.role} at ${app.company}?`)) return;

    try {
      await api.delete(`/applications/${app._id}`);
      await load();
    } catch (err) {
      setError(err.response?.data?.error || 'Could not delete application.');
    }
  };

  const contacted = async (app) => {
    setContactingId(app._id);
    setError('');

    try {
      await api.patch(`/applications/${app._id}/contacted`);
      await load();
    } catch (err) {
      setError(err.response?.data?.error || 'Could not update follow-up.');
    } finally {
      setContactingId(null);
    }
  };

  const edit = (app) => {
    setEditing(app);
    setFormOpen(true);
  };

  const closeForm = () => {
    setFormOpen(false);
    setEditing(null);
  };

  return (
    <div className="page-wrap">
      <header className="topbar">
        <div>
          <span className="eyebrow">YOUR JOB SEARCH</span>
          <h1>Applications</h1>
          <p className="muted">Keep every opportunity moving forward.</p>
        </div>

        <button
          className="button-primary"
          onClick={() => {
            setEditing(null);
            setFormOpen(true);
          }}
        >
          <Plus size={17} /> Add application
        </button>
      </header>

      <section className="toolbar">
        <div className="search-box">
          <Search size={17} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search company, role, location..."
          />
        </div>

        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          {statusOptions.map((s) => <option key={s}>{s}</option>)}
        </select>

        <span className="result-count">
          {visible.length} {visible.length === 1 ? 'application' : 'applications'}
        </span>
      </section>

      {error && <div className="alert-error">{error}</div>}

      {loading ? (
        <div className="loading-card">Loading applications...</div>
      ) : visible.length ? (
        <div className="application-grid">
          {visible.map((app) => {
            const isActive = !['Offer', 'Rejected'].includes(app.status);
            const contactedTodayAlready = contactedToday(app.lastFollowUpAt);

            return (
              <article className="application-card" key={app._id}>
                <div className="application-card-top">
                  <div className="company-avatar large">
                    {app.company.slice(0, 1).toUpperCase()}
                  </div>

                  <div className="card-actions">
                    <button className="icon-button" title="Edit" onClick={() => edit(app)}>
                      <Edit3 size={16} />
                    </button>

                    <button className="icon-button danger-icon" title="Delete" onClick={() => remove(app)}>
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>

                <Status status={app.status} />

                <h3>{app.role}</h3>
                <p className="company-name">{app.company}</p>

                <div className="application-meta">
                  <span><BriefcaseBusiness size={14} />{app.jobType}</span>
                  {app.location && <span>{app.location}</span>}
                  <span><CalendarDays size={14} />{formatDate(app.appliedAt)}</span>
                </div>

                {isActive && app.followUp?.isDue && (
                  <div className="due-banner">
                    Follow-up is due - {formatDate(app.followUp.dueAt)}
                  </div>
                )}

                {isActive && (
                  <div className="follow-up-info">
                    {app.lastFollowUpAt ? (
                      <>
                        <p>Last contacted: <strong>{formatDate(app.lastFollowUpAt)}</strong></p>
                        <p>Next follow-up: <strong>{formatDate(app.followUp?.dueAt)}</strong></p>
                      </>
                    ) : (
                      <p>Follow-up scheduled: <strong>{formatDate(app.followUp?.dueAt)}</strong></p>
                    )}
                  </div>
                )}

                {app.notes && (
                  <p className="notes-preview">
                    <FileText size={14} />
                    {app.notes.length > 110 ? `${app.notes.slice(0, 110)}...` : app.notes}
                  </p>
                )}

                <div className="application-card-footer">
                  {app.jobUrl ? (
                    <a href={app.jobUrl} target="_blank" rel="noreferrer" className="text-link">
                      <ExternalLink size={14} /> Job post
                    </a>
                  ) : (
                    <span className="muted tiny">Added to ApplyWise</span>
                  )}

                  <div className="card-footer-actions">
                    <button className="mini-button" onClick={() => setEmailApp(app)}>
                      <Mail size={14} /> Draft email
                    </button>

                    {isActive && (
                      <button
                        className="mini-button done-button"
                        onClick={() => contacted(app)}
                        disabled={contactingId === app._id || contactedTodayAlready}
                        title={contactedTodayAlready ? 'Already marked as contacted today' : 'Record a recruiter follow-up'}
                      >
                        <Check size={14} />
                        {contactingId === app._id
                          ? 'Saving...'
                          : contactedTodayAlready
                            ? 'Contacted today'
                            : 'Mark contacted'}
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="content-card empty-state">
          <div className="empty-icon"><BriefcaseBusiness size={23} /></div>
          <h3>{query || status !== 'All statuses' ? 'No matching applications' : 'No applications yet'}</h3>
          <p>
            {query || status !== 'All statuses'
              ? 'Try changing your search or filter.'
              : 'Add an opportunity to start tracking your job search.'}
          </p>

          {!query && status === 'All statuses' && (
            <button className="button-primary" onClick={() => setFormOpen(true)}>
              <Plus size={16} /> Add application
            </button>
          )}
        </div>
      )}

      {formOpen && (
        <ApplicationForm
          initialValue={editing}
          onClose={closeForm}
          onSave={save}
          saving={saving}
        />
      )}

      {emailApp && (
        <EmailDraftModal application={emailApp} onClose={() => setEmailApp(null)} />
      )}
    </div>
  );
}

function Status({ status }) {
  return <span className={`status-badge status-${status.toLowerCase()}`}>{status}</span>;
}
