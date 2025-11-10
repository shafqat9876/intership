import React, { useState } from 'react';
import { useTickets } from '../contexts/TicketContext';
import { useUsers } from '../contexts/UserContext';
import ModalConfirm from '../components/ModalConfirm';

export default function Tickets() {
  const { tickets, addTicket, updateTicket, deleteTicket, bookTicket, unbookTicket } = useTickets();
  const { users } = useUsers();

  const [form, setForm] = useState({ flightNo:'', time:'', gate:'', status:'On Time' });
  const [editing, setEditing] = useState(null);
  const [confirm, setConfirm] = useState(null);

  const submit = e => {
    e.preventDefault();
    if(editing) {
      updateTicket(editing, form);
      setEditing(null);
    } else addTicket(form);
    setForm({ flightNo:'', time:'', gate:'', status:'On Time' });
  };

  return (
    <div>
      <h3>Tickets (Flights)</h3>

      <form onSubmit={submit} className="mb-3">
        <input className="form-control mb-2" placeholder="Flight No" value={form.flightNo} onChange={e=>setForm({...form, flightNo:e.target.value})}/>
        <input className="form-control mb-2" placeholder="Time" value={form.time} onChange={e=>setForm({...form, time:e.target.value})}/>
        <input className="form-control mb-2" placeholder="Gate" value={form.gate} onChange={e=>setForm({...form, gate:e.target.value})}/>
        <input className="form-control mb-2" placeholder="Status" value={form.status} onChange={e=>setForm({...form, status:e.target.value})}/>
        <button className="btn btn-primary">{editing ? 'Save' : 'Add Ticket'}</button>
      </form>

      <table className="table">
        <thead>
          <tr>
            <th>Flight</th>
            <th>Time</th>
            <th>Gate</th>
            <th>Status</th>
            <th>Booked By</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {tickets.map(t => (
            <tr key={t.id}>
              <td>{t.flightNo}</td>
              <td>{t.time}</td>
              <td>{t.gate}</td>
              <td>{t.status}</td>
              <td>{t.bookings?.map(b => users.find(u => u.id === b)?.name).filter(Boolean).join(', ') || '-'}</td>
              <td>
                <button className="btn btn-sm btn-outline-secondary me-1"
                  onClick={()=>{ setEditing(t.id); setForm({ flightNo:t.flightNo, time:t.time, gate:t.gate, status:t.status }) }}>
                  Edit
                </button>

                <button className="btn btn-sm btn-danger me-1" onClick={()=>setConfirm(t.id)}>
                  Delete
                </button>

                <button className="btn btn-sm btn-success me-1"
                  onClick={()=> users[0] ? bookTicket(t.id, users[0].id) : alert('Add a user first')}>
                  Book for first user
                </button>

                <button className="btn btn-sm btn-warning"
                  onClick={()=> users[0] ? unbookTicket(t.id, users[0].id) : null}>
                  Unbook
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {confirm && <ModalConfirm
        title="Delete ticket?"
        body="Confirm delete ticket"
        onCancel={()=>setConfirm(null)}
        onConfirm={()=>{ deleteTicket(confirm); setConfirm(null) }}
      />}
    </div>
  )
}
