// src/routes/AppRoutes.jsx
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Chat from "../pages/chats/Chat";
import Messages from "../pages/messages/Message";


import Dashboard from '../pages/Dashboard/Dashboard';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/chat" element={<Chat />} />
  <Route path="/messages" element={<Messages />} />
    </Routes>
  );
};

export default AppRoutes;
