import React, { useEffect, useState } from 'react';
import ClientCard from '../components/ClientCard';

const Dashboard = () => {
  const [clients, setClients] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [email, setEmail] = useState('');

  useEffect(() => {
    const savedClients = JSON.parse(localStorage.getItem('clients')) || [];
    setClients(savedClients);
  }, []);

  const handleDelete = (id) => {
    const updatedClients = clients.filter(client => client.id !== id);
    setClients(updatedClients);
    localStorage.setItem('clients', JSON.stringify(updatedClients));
  };

  const handleEdit = (id) => {
    const newName = prompt("Enter new name:");
    const updatedClients = clients.map(client =>
      client.id === id ? { ...client, name: newName || client.name } : client
    );
    setClients(updatedClients);
    localStorage.setItem('clients', JSON.stringify(updatedClients));
  };

  const handleAdd = () => {
    const name = prompt("Enter client name:");
    const email = prompt("Enter client email:");
    const phone = prompt("Enter client phone:");
    if (name && email && phone) {
      const newClient = {
        id: Date.now(),
        name,
        email,
        phone,
      };
      const updated = [...clients, newClient];
      setClients(updated);
      localStorage.setItem('clients', JSON.stringify(updated));
    }
  };

  const filteredClients = clients.filter(client =>
    client.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div
      className="min-h-screen flex flex-col justify-between bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1498050108023-c5249f4df085')",
      }}
    >
      <div className="bg-black bg-opacity-60 text-white flex-1 p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold">All Clients</h2>
          <input
            type="text"
            placeholder="Search clients..."
            className="p-2 rounded text-black  bg-blue-700"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <button
          onClick={handleAdd}
          className="mb-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Add New Client
        </button>

       <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-2 gap-4 text-black">
  {filteredClients.map((client) => (
    <ClientCard
      key={client.id}
      client={client}
      onDelete={() => handleDelete(client.id)}
      onEdit={() => handleEdit(client.id)}
    />
  ))}
</div>

      </div>

      {/* Footer */}
      <footer className="bg-black text-white text-sm py-6 border-t shadow mt-8">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-4 text-center md:text-left">
          <div>
            <h4 className="font-semibold text-lg mb-2">Smart Client Manager</h4>
            <p>Manage clients efficiently with a simple React app.</p>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-2">Quick Links</h4>
            <ul>
              <li><a href="/" className="hover:underline">Dashboard</a></li>
              <li><a href="/add" className="hover:underline">Add Client</a></li>
              <li><a href="/login" className="hover:underline">Login</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-2">Subscribe</h4>
            <input
              type="email"
              placeholder="Your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="p-2 border rounded w-full mb-2"
            />
            <button className="bg-blue-600 text-white px-4 py-2 rounded w-full hover:bg-blue-700">
              Subscribe
            </button>
          </div>
        </div>
        <p className="text-center text-gray-500 mt-4">
          &copy; {new Date().getFullYear()} Smart Client Manager. All rights reserved.
        </p>
      </footer>
    </div>
  );
};

export default Dashboard;
