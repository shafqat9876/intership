import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function NavBar(){
  const { user, logout } = useAuth();
  const nav = useNavigate();

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm">
      <div className="container">
        <Link to="/" className="navbar-brand d-flex align-items-center">
          <div className="me-2 rounded-circle bg-primary text-white d-flex align-items-center justify-content-center" style={{width:36,height:36}}>✈️</div>
          <div>
            <div className="brand">Airport AMS</div>
            <small className="text-muted">Frontend Demo</small>
          </div>
        </Link>

        <div className="collapse navbar-collapse">
          <ul className="navbar-nav ms-4">
            <li className="nav-item"><Link className="nav-link" to="/dashboard">Dashboard</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/flights">Flights</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/tickets">Tickets</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/users">Users</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/bookings">Bookings</Link></li>
          </ul>
        </div>

        <div className="ms-auto d-flex align-items-center">
          {user ? (
            <>
              <div className="me-3 text-end">
                <div className="fw-semibold">{user.name || user.email}</div>
                <small className="text-muted">Signed in</small>
              </div>
              <button className="btn btn-outline-danger btn-sm" onClick={() => { logout(); nav('/login'); }}>Logout</button>
            </>
          ) : (
            <Link className="btn btn-primary" to="/login">Login</Link>
          )}
        </div>
      </div>
    </nav>
  );
}
