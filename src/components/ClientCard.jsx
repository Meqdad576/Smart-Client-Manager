// src/components/ClientCard.jsx
export default function ClientCard({ client, onEdit, onDelete }) {
  return (
    <div className="bg-white shadow p-4 rounded-lg flex justify-between items-center">
      <div>
        <h2 className="text-lg font-semibold">{client.name}</h2>
        <p>Email: {client.email}</p>
        <p>Phone: {client.phone}</p>
        <p>Company: {client.company}</p>
      </div>
      <div className="space-x-2">
        <button onClick={() => onEdit(client)} className="bg-yellow-500 text-white px-3 py-1 rounded">Edit</button>
        <button onClick={() => onDelete(client.id)} className="bg-red-500 text-white px-3 py-1 rounded">Delete</button>
      </div>
    </div>
  );
}
