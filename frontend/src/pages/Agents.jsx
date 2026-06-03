import React, { useEffect, useState } from 'react';
import { agentsService } from '../services/api';

function Agents() {
  const [agents, setAgents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState('');
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
  });

  useEffect(() => {
    loadAgents();
  }, []);

  const loadAgents = async () => {
    try {
      setLoading(true);
      const response = await agentsService.getAll('org-id');
      setAgents(response.data);
    } catch (error) {
      console.error('Error loading agents:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const createAgent = async (event) => {
    event.preventDefault();
    try {
      await agentsService.create(form);
      setMessage('Agent created successfully.');
      setForm({ firstName: '', lastName: '', email: '', phone: '' });
      setShowForm(false);
      await loadAgents();
    } catch (error) {
      setMessage('Could not create agent. Check for duplicate email.');
    }
  };

  const deactivateAgent = async (id) => {
    await agentsService.delete(id);
    setMessage('Agent deactivated.');
    await loadAgents();
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Manage Agents</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          + New Agent
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-lg shadow p-6">
          <form onSubmit={createAgent} className="space-y-4">
            <input value={form.firstName} onChange={(e) => updateField('firstName', e.target.value)} required type="text" placeholder="First Name" className="w-full px-4 py-2 border rounded-lg" />
            <input value={form.lastName} onChange={(e) => updateField('lastName', e.target.value)} required type="text" placeholder="Last Name" className="w-full px-4 py-2 border rounded-lg" />
            <input value={form.email} onChange={(e) => updateField('email', e.target.value)} required type="email" placeholder="Email" className="w-full px-4 py-2 border rounded-lg" />
            <input value={form.phone} onChange={(e) => updateField('phone', e.target.value)} type="tel" placeholder="Phone" className="w-full px-4 py-2 border rounded-lg" />
            <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700">
              Create Agent
            </button>
          </form>
        </div>
      )}

      {message && <div className="bg-blue-50 text-blue-800 rounded-lg p-4">{message}</div>}

      <div className="bg-white rounded-lg shadow overflow-hidden">
        {loading ? (
          <div className="p-6 text-center text-gray-600">Loading agents...</div>
        ) : (
          <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Calls</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Conversion Rate</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {agents.map((agent) => (
              <tr key={agent.id}>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {agent.firstName} {agent.lastName}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{agent.email}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{agent.totalCallsHandled}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{agent.conversionRate.toFixed(2)}%</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  <button onClick={() => deactivateAgent(agent.id)} className="text-red-600 hover:text-red-900">Deactivate</button>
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

export default Agents;
