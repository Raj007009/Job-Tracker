import { createRoot } from 'react-dom/client';
import { useState } from 'react';
import Jobs from './Jobs.jsx';
import Login from './Login.jsx';
import './style.css';

function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const save = (value) => {
    value ? localStorage.setItem('token', value) : localStorage.removeItem('token');
    setToken(value);
  };
  return <main>{token ? <Jobs onLogout={() => save(null)} /> : <Login onLogin={save} />}</main>;
}

createRoot(document.getElementById('root')).render(<App />);
