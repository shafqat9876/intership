import React from 'react';
import { useTickets } from '../contexts/TicketContext';

const TicketList = () => {
  const { tickets, deleteTicket } = useTickets();

  if (tickets.length === 0) return <p>No tickets booked yet.</p>;

  return (
    <ul>
      {tickets.map(ticket => (
        <li key={ticket.id}>
          {ticket.name} 
          <button onClick={() => deleteTicket(ticket.id)}>Delete / Unbook</button>
        </li>
      ))}
    </ul>
  );
};

export default TicketList;
