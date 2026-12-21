import { useState } from 'react';
import { api } from './api.js';

export default function Login({ onLogin }) {
  const [isNew, setIsNew] = useState(false);
  const [error, setError] = useState('');

  async function submit(e) {
    e.preventDefault();
    try {
      const body = Object.fromEntries(new FormData(e.target));
      const { token } = await api(isNew ? '/register' : '/login', 'POST', body);
      onLogin(token);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <form onSubmit={submit} className="stack">
      <h1>Job tracker</h1>
      <input name="email" type="email" placeholder="Email" aria-label="Email" required />
      <input name="password" type="password" placeholder="Password" aria-label="Password" minLength="8" required />
      <button>{isNew ? 'Create account' : 'Log in'}</button>
      <button type="button" className="link" onClick={() => setIsNew(!isNew)}>
        {isNew ? 'I already have an account' : 'I need an account'}
      </button>
      {error && <p role="alert">{error}</p>}
    </form>
  );
}
