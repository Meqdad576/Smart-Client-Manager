// src/pages/EditClient.jsx
import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';

const EditClient = () => {
  const { id } = useParams();
  const [formData, setFormData] = useState({ name: '', email: '', phone: '' });

  useEffect(() => {
    // Fetch data by ID
    setFormData({ name: 'Dummy Name', email: 'dummy@example.com', phone: '03001234567' });
  }, [id]);

  const handleChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    console.log('Updated client:', formData);
    // TODO: Send updated data
  };

  return (
    <div className="p-6 max-w-md mx-auto">
      <h2 className="text-xl font-bold mb-4">Edit Client</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input name="name" value={formData.name} onChange={handleChange} className="w-full p-2 border" />
        <input name="email" value={formData.email} onChange={handleChange} className="w-full p-2 border" />
        <input name="phone" value={formData.phone} onChange={handleChange} className="w-full p-2 border" />
        <button type="submit" className="bg-green-600 text-white px-4 py-2">Update Client</button>
      </form>
    </div>
  );
};

export default EditClient;
