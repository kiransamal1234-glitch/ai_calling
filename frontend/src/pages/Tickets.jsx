import React, { useCallback, useEffect, useState } from 'react';
import { ticketsService } from '../services/api';

function Tickets() {
  const [tickets, setTickets] = useState([]);
  const [statusFilter, setStatusFilter] = useState('');
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState('');
  const [form, setForm] = useState({
    subject: '',
    description: '',
    priority: 'medium',
  });

  const loadTickets = useCallback(async () => {
    setLoading(true);
    try {
      const response = await ticketsService.getAll(null, statusFilter);
      setTickets(response.data);
    } catch (error) {
      setMessage('Could not load tickets.');
    } finally {
      setLoading(false);
    }
  }, [statusFilter]);

  useEffect(() => {
    loadTickets();
  }, [loadTickets]);

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const createTicket = async (event) => {
    event.preventDefault();
    try {
      await ticketsService.create(form);
      setMessage('Ticket created successfully.');
      setForm({ subject: '', description: '', priority: 'medium' });
      setShowForm(false);
      await loadTickets();
    } catch (error) {
      setMessage('Could not create ticket.');
    }
  };

  const updateTicket = async (id, data) => {
    await ticketsService.update(id, data);
    setMessage('Ticket updated.');
    await loadTickets();
  };

  const deleteTicket = async (id) => {
    await ticketsService.delete(id);
    setMessage('Ticket deleted.');
    await loadTickets();
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">View All Tickets</h1>
        <div className="flex gap-3">
          <button onClick={() => setShowForm(!showForm)} className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">+ New Ticket</button>
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="px-4 py-2 border rounded-lg">
            <option value="">All Status</option>
            <option value="open">Open</option>
            <option value="in-progress">In Progress</option>
            <option value="resolved">Resolved</option>
            <option value="closed">Closed</option>
          </select>
        </div>
      </div>

      {showForm && (
        <form onSubmit={createTicket} className="grid gap-4 bg-white p-6 rounded-lg shadow md:grid-cols-3">
          <input value={form.subject} onChange={(e) => updateField('subject', e.target.value)} required className="px-4 py-2 border rounded-lg" placeholder="Subject" />
          <select value={form.priority} onChange={(e) => updateField('priority', e.target.value)} className="px-4 py-2 border rounded-lg">
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
            <option value="urgent">Urgent</option>
          </select>
          <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700">Create Ticket</button>
          <textarea value={form.description} onChange={(e) => updateField('description', e.target.value)} required className="md:col-span-3 px-4 py-2 border rounded-lg" placeholder="Description" />
        </form>
      )}

      {message && <div className="bg-blue-50 text-blue-800 rounded-lg p-4">{message}</div>}

      <div className="bg-white rounded-lg shadow overflow-hidden">
        {loading ? (
          <div className="p-6 text-center text-gray-600">Loading tickets...</div>
        ) : (
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                {['Ticket', 'Subject', 'Priority', 'Status', 'Lead', 'Agent', 'Actions'].map((header) => (
                  <th key={header} className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">{header}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {tickets.map((ticket) => (
                <tr key={ticket.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{ticket.ticketNumber}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{ticket.subject}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{ticket.priority}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{ticket.status}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{ticket.lead ? `${ticket.lead.firstName} ${ticket.lead.lastName}` : '-'}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{ticket.assignedAgent ? `${ticket.assignedAgent.firstName} ${ticket.assignedAgent.lastName}` : '-'}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <div className="flex gap-3">
                      <button onClick={() => updateTicket(ticket.id, { status: 'in-progress' })} className="text-blue-600 hover:text-blue-900">Start</button>
                      <button onClick={() => updateTicket(ticket.id, { status: 'resolved' })} className="text-green-600 hover:text-green-900">Resolve</button>
                      <button onClick={() => updateTicket(ticket.id, { status: 'closed' })} className="text-gray-600 hover:text-gray-900">Close</button>
                      <button onClick={() => deleteTicket(ticket.id)} className="text-red-600 hover:text-red-900">Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default Tickets;
