import React, { createContext, useContext, useState } from 'react';

const TicketContext = createContext();

export const TicketProvider = ({ children }) => {
  const [tickets, setTickets] = useState([]);

  // Add ticket
  const addTicket = (ticket) => {
    const newTicket = { ...ticket, id: Date.now(), bookings: [] };
    setTickets([...tickets, newTicket]);
  };

  // Update ticket
  const updateTicket = (id, updated) => {
    setTickets(tickets.map(t => t.id === id ? { ...t, ...updated } : t));
  };

  // Delete ticket
  const deleteTicket = (id) => {
    setTickets(tickets.filter(t => t.id !== id));
  };

  // Book ticket for user
  const bookTicket = (ticketId, userId) => {
    setTickets(tickets.map(t => {
      if(t.id === ticketId){
        // prevent duplicate bookings
        const alreadyBooked = t.bookings?.includes(userId);
        return { ...t, bookings: alreadyBooked ? t.bookings : [...(t.bookings || []), userId] };
      }
      return t;
    }));
  };

  // Unbook ticket for user
  const unbookTicket = (ticketId, userId) => {
    setTickets(tickets.map(t => {
      if(t.id === ticketId){
        return { ...t, bookings: (t.bookings || []).filter(b => b !== userId) };
      }
      return t;
    }));
  };

  return (
    <TicketContext.Provider value={{ tickets, addTicket, updateTicket, deleteTicket, bookTicket, unbookTicket }}>
      {children}
    </TicketContext.Provider>
  );
};

export const useTickets = () => useContext(TicketContext);
