import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import AddClient from './pages/AddClient';
import EditClient from './pages/EditClient';
import Auth from './pages/Auth';

const App = () => {
  return (
    <div className="flex">
      <Navbar />
      <div className="ml-52 w-full">
     <Routes>
  <Route path="/" element={<Auth />} />
  <Route path="/Auth" element={<Auth />} />
  <Route path="/login" element={<Auth />} /> {/* 👈 Add this */}
  <Route path="/dashboard" element={<Dashboard />} />
  <Route path="/add" element={<AddClient />} />
  <Route path="/edit/:id" element={<EditClient />} />
</Routes>

      </div>
    </div>
  );
};

export default App;
