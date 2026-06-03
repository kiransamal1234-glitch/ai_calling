import React, { useCallback, useEffect, useState } from 'react';
import { leadsService } from '../services/api';

function Leads() {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(false);
  const [statusFilter, setStatusFilter] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState('');
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    phoneNumber: '',
    email: '',
    source: 'manual',
  });

  const loadLeads = useCallback(async () => {
    try {
      setLoading(true);
      const response = await leadsService.getAll('org-id', statusFilter);
      setLeads(response.data);
    } catch (error) {
      console.error('Error loading leads:', error);
    } finally {
      setLoading(false);
    }
  }, [statusFilter]);

  useEffect(() => {
    loadLeads();
  }, [loadLeads]);

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const createLead = async (event) => {
    event.preventDefault();
    try {
      await leadsService.create(form);
      setMessage('Lead created successfully.');
      setForm({ firstName: '', lastName: '', phoneNumber: '', email: '', source: 'manual' });
      setShowForm(false);
      await loadLeads();
    } catch (error) {
      setMessage('Could not create lead. Check required fields and duplicate phone number.');
    }
  };

  const updateStatus = async (id, status) => {
    await leadsService.update(id, { status });
    setMessage(`Lead marked as ${status}.`);
    await loadLeads();
  };

  const deleteLead = async (id) => {
    await leadsService.delete(id);
    setMessage('Lead deleted.');
    await loadLeads();
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Assign Leads</h1>
        <div className="flex gap-3">
          <button onClick={() => setShowForm(!showForm)} className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">+ New Lead</button>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2 border rounded-lg"
          >
            <option value="">All Status</option>
            <option value="new">New</option>
            <option value="contacted">Contacted</option>
            <option value="qualified">Qualified</option>
            <option value="converted">Converted</option>
          </select>
        </div>
      </div>

      {showForm && (
        <form onSubmit={createLead} className="grid gap-4 bg-white p-6 rounded-lg shadow md:grid-cols-3">
          <input value={form.firstName} onChange={(e) => updateField('firstName', e.target.value)} required className="px-4 py-2 border rounded-lg" placeholder="First name" />
          <input value={form.lastName} onChange={(e) => updateField('lastName', e.target.value)} required className="px-4 py-2 border rounded-lg" placeholder="Last name" />
          <input value={form.phoneNumber} onChange={(e) => updateField('phoneNumber', e.target.value)} required className="px-4 py-2 border rounded-lg" placeholder="Phone number" />
          <input value={form.email} onChange={(e) => updateField('email', e.target.value)} type="email" className="px-4 py-2 border rounded-lg" placeholder="Email" />
          <input value={form.source} onChange={(e) => updateField('source', e.target.value)} className="px-4 py-2 border rounded-lg" placeholder="Source" />
          <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700">Create Lead</button>
        </form>
      )}

      {message && <div className="bg-blue-50 text-blue-800 rounded-lg p-4">{message}</div>}

      <div className="bg-white rounded-lg shadow overflow-hidden">
        {loading ? (
          <div className="p-6 text-center text-gray-600">Loading leads...</div>
        ) : (
          <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Phone</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Source</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {leads.map((lead) => (
              <tr key={lead.id}>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {lead.firstName} {lead.lastName}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{lead.phoneNumber}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{lead.email}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                    {lead.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{lead.source}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  <div className="flex gap-3">
                    <button onClick={() => updateStatus(lead.id, 'contacted')} className="text-blue-600 hover:text-blue-900">Contacted</button>
                    <button onClick={() => updateStatus(lead.id, 'converted')} className="text-green-600 hover:text-green-900">Convert</button>
                    <button onClick={() => deleteLead(lead.id)} className="text-red-600 hover:text-red-900">Delete</button>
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

export default Leads;
