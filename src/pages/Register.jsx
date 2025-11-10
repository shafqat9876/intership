import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Register(){
  const { register } = useAuth();
  const nav = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const submit = (e) => {
    e.preventDefault();
    if(!name || !email || !password) return alert('Fill all fields');
    const payload = { id: Date.now().toString(), name, email, password };
    register(payload);
    nav('/dashboard');
  };

  return (
    <div className="d-flex align-items-center justify-content-center vh-100">
      <div className="card shadow-lg" style={{width:520}}>
        <div className="card-body p-4">
          <h3 className="brand mb-3">Create an account</h3>
          <form onSubmit={submit}>
            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label">Full name</label>
                <input className="form-control" value={name} onChange={e=>setName(e.target.value)} required />
              </div>
              <div className="col-md-6 mb-3">
                <label className="form-label">Email</label>
                <input className="form-control" type="email" value={email} onChange={e=>setEmail(e.target.value)} required />
              </div>
            </div>

            <div className="mb-3">
              <label className="form-label">Password</label>
              <input className="form-control" type="password" value={password} onChange={e=>setPassword(e.target.value)} required />
            </div>

            <div className="d-flex gap-2">
              <button className="btn btn-primary">Register</button>
              <button type="button" className="btn btn-outline-secondary" onClick={()=>{setName('');setEmail('');setPassword('');}}>Clear</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
