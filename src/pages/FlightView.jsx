import React from 'react';
import { useTickets } from '../contexts/TicketContext';
import { useAuth } from '../contexts/AuthContext';

export default function FlightView(){
  const { tickets } = useTickets();
  const { user } = useAuth();

  const myFlights = user ? tickets.filter(t => (t.bookings||[]).includes(user.id)) : [];

  return (
    <div>
      <h4>All Flights</h4>
      <div className="row">
        {tickets.map(t => (
          <div className="col-md-4 mb-3" key={t.id}>
            <div className="card h-100">
              <div className="card-body">
                <h6 className="fw-semibold">{t.flightNo}</h6>
                <p className="mb-1 small text-muted">{t.time} • Gate {t.gate}</p>
                <p className="mb-0"><strong>Status:</strong> {t.status}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <h5 className="mt-4">My Booked Flights</h5>
      {myFlights.length ? myFlights.map(f => <div key={f.id} className="card p-2 mb-2">{f.flightNo} — {f.time}</div>) : <div className="text-muted">No booked flights</div>}
    </div>
  );
}
