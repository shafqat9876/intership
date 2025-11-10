import React from 'react';
import { Link } from 'react-router-dom';
import { useUsers } from '../contexts/UserContext';
import { useTickets } from '../contexts/TicketContext';

export default function Dashboard(){
  const { users } = useUsers();
  const { tickets } = useTickets();

  return (
    <div>
      <div className="row mb-3">
        <div className="col-md-8">
          <div className="card card-hero p-3">
            <div className="d-flex justify-content-between">
              <div>
                <h4 className="mb-0">Welcome to Airport AMS</h4>
                <small className="text-muted">Manage users, flights & bookings</small>
              </div>
              <div className="text-end">
                <div className="h5 mb-0">{tickets.length}</div>
                <small className="text-muted">Flights</small>
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card p-3">
            <div>
              <div className="h5">{users.length}</div>
              <small className="text-muted">Registered users</small>
            </div>
            <div className="mt-3">
              <Link to="/users" className="btn btn-outline-primary btn-sm">Manage users</Link>
              <Link to="/tickets" className="btn btn-primary btn-sm ms-2">Manage tickets</Link>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-md-6">
          <div className="card p-3">
            <h6>Quick actions</h6>
            <Link to="/tickets" className="d-block mb-2">Create or edit flights</Link>
            <Link to="/bookings" className="d-block">View bookings</Link>
          </div>
        </div>
        <div className="col-md-6">
          <div className="card p-3">
            <h6>Tips</h6>
            <p className="small text-muted mb-0">Use the Tickets page to add gate/time/status. Use Bookings to see who booked which flight.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
