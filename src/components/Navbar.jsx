// src/components/Navbar.jsx
import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="h-screen w-52 bg-blue-600 text-white fixed left-0 top-0 p-6 flex flex-col space-y-4">
      <h2 className="text-2xl font-bold mb-6">Smart Client</h2>
      <Link to="/" className="hover:text-gray-300">Dashboard</Link>
      <Link to="/add" className="hover:text-gray-300">Add Client</Link>
      <Link to="/login" className="hover:text-gray-300">Login</Link>
    </div>
  );
};

export default Navbar;
