import React, { useState } from "react";
import { useTickets } from "../contexts/TicketContext";

const Bookings = () => {
  const { tickets, bookTicket, unbookTicket } = useTickets();
  const [newTicket, setNewTicket] = useState({ id: "", name: "" });

  const handleBook = () => {
    if (newTicket.id && newTicket.name) {
      bookTicket({ ...newTicket });
      setNewTicket({ id: "", name: "" });
    }
  };

  return (
    <div className="container mt-4">
      <h2>Tickets Booking</h2>

      <div className="mb-3">
        <input
          type="text"
          placeholder="Ticket ID"
          className="form-control mb-2"
          value={newTicket.id}
          onChange={(e) => setNewTicket({ ...newTicket, id: e.target.value })}
        />
        <input
          type="text"
          placeholder="Name"
          className="form-control mb-2"
          value={newTicket.name}
          onChange={(e) =>
            setNewTicket({ ...newTicket, name: e.target.value })
          }
        />
        <button className="btn btn-primary" onClick={handleBook}>
          Book Ticket
        </button>
      </div>

      <h4>Booked Tickets</h4>
      <ul className="list-group">
        {tickets.map((ticket) => (
          <li
            key={ticket.id}
            className="list-group-item d-flex justify-content-between align-items-center"
          >
            {ticket.id} - {ticket.name}
            <button
              className="btn btn-danger btn-sm"
              onClick={() => unbookTicket(ticket.id)}
            >
              Cancel
            </button>
          </li>
        ))}
        {tickets.length === 0 && <li className="list-group-item">No tickets booked</li>}
      </ul>
    </div>
  );
};

export default Bookings;
