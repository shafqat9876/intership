import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

export default function Login(){
  const { login } = useAuth();
  const nav = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');

  const submit = (e) => {
    e.preventDefault();
    setErr('');
    if (!email || !password) { setErr('Please fill all fields'); return; }
    const ok = login(email.trim(), password);
    if (ok) nav('/dashboard'); else setErr('Invalid credentials — create account or check credentials');
  };

  return (
    <div className="d-flex align-items-center justify-content-center vh-100">
      <div className="card shadow-lg" style={{width:420}}>
        <div className="card-body p-4">
          <h3 className="text-center brand mb-3">✈️ Airport AMS</h3>
          <p className="text-center text-muted small mb-4">Fast demo login — create an account if you don't have one</p>

          {err && <div className="alert alert-danger">{err}</div>}

          <form onSubmit={submit}>
            <div className="mb-3">
              <label className="form-label">Email</label>
              <input className="form-control form-focus" type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" required />
            </div>

            <div className="mb-3">
              <label className="form-label">Password</label>
              <input className="form-control form-focus" type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Enter your password" required />
            </div>

            <button className="btn btn-primary w-100 py-2 mb-2" type="submit">Login</button>
            <Link className="btn btn-outline-secondary w-100" to="/register">Create Account</Link>
          </form>
        </div>
      </div>
    </div>
  );
}
