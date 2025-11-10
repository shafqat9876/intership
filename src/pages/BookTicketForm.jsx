import React, { useState } from 'react';
import { useTickets } from '../contexts/TicketContext';

const BookTicketForm = () => {
  const { addTicket } = useTickets();
  const [name, setName] = useState('');

  const submit = (e) => {
    e.preventDefault();
    if (name.trim() === '') return;
    addTicket({ id: Date.now(), name });
    setName('');
  };

  return (
    <form onSubmit={submit}>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter ticket name"
      />
      <button type="submit">Add Ticket</button>
    </form>
  );
};

export default BookTicketForm;
