import { useEffect, useState } from 'react';
import { api } from './api.js';

const STATUSES = ['Applied', 'Interview', 'Offer', 'Rejected'];

export default function Jobs({ onLogout }) {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState(null);

  // Run an API call with shared error handling; an expired token logs out
  async function run(action) {
    try {
      setError('');
      await action();
      return true;
    } catch (err) {
      err.status === 401 ? onLogout() : setError(err.message);
      return false;
    }
  }

  useEffect(() => {
    run(async () => setJobs(await api('/jobs'))).finally(() => setLoading(false));
  }, []);

  function add(e) {
    e.preventDefault();
    const form = e.target;
    run(async () => {
      const job = await api('/jobs', 'POST', Object.fromEntries(new FormData(form)));
      setJobs((list) => [job, ...list]);
      form.reset();
    });
  }

  const update = (id, changes) => run(async () => {
    const saved = await api(`/jobs/${id}`, 'PATCH', changes);
    setJobs((list) => list.map((j) => (j._id === id ? saved : j)));
  });

  function saveEdit(e, id) {
    e.preventDefault();
    update(id, Object.fromEntries(new FormData(e.target))).then((saved) => {
      if (saved) setEditing(null);
    });
  }

  const remove = (id) => run(async () => {
    await api(`/jobs/${id}`, 'DELETE');
    setJobs((list) => list.filter((j) => j._id !== id));
  });

  const term = search.trim().toLowerCase();
  const shown = jobs.filter((j) =>
    (filter === 'All' || j.status === filter) && `${j.company} ${j.role}`.toLowerCase().includes(term));

  return (
    <>
      <header><h1>Job tracker</h1><button className="link" onClick={onLogout}>Log out</button></header>
      <form onSubmit={add} className="row">
        <input name="company" placeholder="Company" aria-label="Company" required />
        <input name="role" placeholder="Role" aria-label="Role" required />
        <input name="appliedOn" type="date" aria-label="Date applied" />
        <button>Add application</button>
      </form>
      <nav className="row">
        {['All', ...STATUSES].map((s) => (
          <button key={s} aria-pressed={filter === s} onClick={() => setFilter(s)}>
            {s} ({s === 'All' ? jobs.length : jobs.filter((j) => j.status === s).length})
          </button>
        ))}
      </nav>
      <div className="row">
        <input type="search" placeholder="Search company or role" aria-label="Search" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>
      {error && <p role="alert">{error}</p>}
      {loading ? <p>Loading applications...</p> : shown.length === 0 && !error && <p>Nothing to show. Add an application, or change the search or filter.</p>}
      <ul>
        {shown.map((job) => (
          <li key={job._id} className="row">
            {editing === job._id ? (
              <form className="row" onSubmit={(e) => saveEdit(e, job._id)}>
                <input name="company" defaultValue={job.company} aria-label="Company" required />
                <input name="role" defaultValue={job.role} aria-label="Role" required />
                <button>Save</button>
              </form>
            ) : (
              <span><strong>{job.company}</strong><br />{job.role}, applied {new Date(job.appliedOn).toLocaleDateString()}</span>
            )}
            <button onClick={() => setEditing(editing === job._id ? null : job._id)}>
              {editing === job._id ? 'Cancel' : 'Edit'}
            </button>
            <select value={job.status} aria-label="Status" onChange={(e) => update(job._id, { status: e.target.value })}>
              {STATUSES.map((s) => <option key={s}>{s}</option>)}
            </select>
            <button onClick={() => window.confirm('Delete this application?') && remove(job._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </>
  );
}
