import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Splash from '../pages/Splash';
import Login from '../pages/Login';
import Register from '../pages/Register';
import Dashboard from '../pages/Dashboard';
import Users from '../pages/Users';
import Tickets from '../pages/Tickets';
import Bookings from '../pages/Bookings';
import FlightView from '../pages/FlightView';
import { useAuth } from '../contexts/AuthContext';

export default function AppRoutes() {
  const { splashDone, user } = useAuth();

  return (
    <Routes>
      <Route path="/" element={splashDone ? <Navigate to="/login" /> : <Splash />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={user ? <Dashboard /> : <Navigate to="/login" />} />
      <Route path="/users" element={user ? <Users /> : <Navigate to="/login" />} />
      <Route path="/tickets" element={user ? <Tickets /> : <Navigate to="/login" />} />
      <Route path="/bookings" element={user ? <Bookings /> : <Navigate to="/login" />} />
      <Route path="/flights" element={<FlightView />} />
      <Route path="*" element={<Navigate to={splashDone ? "/login" : "/"} />} />
    </Routes>
  );
}
