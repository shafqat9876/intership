import React, { createContext, useContext, useState } from "react";

const UserContext = createContext();

export function UserProvider({ children }) {
  const [users, setUsers] = useState([]);

  const addUser = (user) => setUsers([...users, user]);
  const updateUser = (id, updatedUser) =>
    setUsers(users.map((u) => (u.id === id ? updatedUser : u)));
  const deleteUser = (id) => setUsers(users.filter((u) => u.id !== id));

  return (
    <UserContext.Provider value={{ users, addUser, updateUser, deleteUser }}>
      {children}
    </UserContext.Provider>
  );
}

export const useUsers = () => useContext(UserContext);
