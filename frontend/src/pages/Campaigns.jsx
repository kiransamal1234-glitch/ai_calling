import React, { useEffect, useState } from 'react';
import { trackingService } from '../services/api';

function Campaigns() {
  const [campaigns, setCampaigns] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [message, setMessage] = useState('');
  const [form, setForm] = useState({
    name: 'June Admission Campaign',
    source: 'facebook',
    medium: 'paid_social',
    budget: '50000',
    targetCity: 'Bangalore',
    targetService: 'Admissions',
    owner: 'Admin',
    status: 'active',
  });

  const loadData = async () => {
    const [campaignResponse, analyticsResponse] = await Promise.all([
      trackingService.getCampaigns(),
      trackingService.getAnalytics(),
    ]);
    setCampaigns(campaignResponse.data);
    setAnalytics(analyticsResponse.data);
  };

  useEffect(() => {
    loadData();
  }, []);

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const createCampaign = async (event) => {
    event.preventDefault();
    try {
      await trackingService.createCampaign(form);
      setMessage('Campaign created successfully.');
      await loadData();
    } catch (error) {
      setMessage('Could not create campaign.');
    }
  };

  const cards = analytics
    ? [
        ['Total Clicks', analytics.clicks],
        ['Unique Campaigns', analytics.campaigns],
        ['Leads Generated', analytics.leads],
        ['Smart Links', analytics.smartLinks],
        ['Conversion Rate', `${analytics.conversionRate}%`],
        ['Page Views', analytics.pageViews],
      ]
    : [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Campaign Manager</h1>
        <p className="mt-2 text-gray-600">Campaign budgets, UTM builder, ROI, source attribution, and lead funnel analytics.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-6">
        {cards.map(([label, value]) => (
          <div key={label} className="bg-white p-4 shadow">
            <p className="text-xs font-medium uppercase text-gray-500">{label}</p>
            <p className="mt-2 text-2xl font-bold text-gray-900">{value}</p>
          </div>
        ))}
      </div>

      <form onSubmit={createCampaign} className="grid gap-4 bg-white p-6 shadow md:grid-cols-4">
        <input value={form.name} onChange={(e) => updateField('name', e.target.value)} className="rounded border px-3 py-2" placeholder="Campaign name" />
        <input value={form.source} onChange={(e) => updateField('source', e.target.value)} className="rounded border px-3 py-2" placeholder="Source" />
        <input value={form.medium} onChange={(e) => updateField('medium', e.target.value)} className="rounded border px-3 py-2" placeholder="Medium" />
        <input value={form.budget} onChange={(e) => updateField('budget', e.target.value)} className="rounded border px-3 py-2" placeholder="Budget" />
        <input value={form.targetCity} onChange={(e) => updateField('targetCity', e.target.value)} className="rounded border px-3 py-2" placeholder="Target city" />
        <input value={form.targetService} onChange={(e) => updateField('targetService', e.target.value)} className="rounded border px-3 py-2" placeholder="Target service" />
        <input value={form.owner} onChange={(e) => updateField('owner', e.target.value)} className="rounded border px-3 py-2" placeholder="Owner" />
        <button className="rounded bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700">Create Campaign</button>
      </form>

      {message && <div className="bg-blue-50 text-blue-800 rounded-lg p-4">{message}</div>}

      <div className="overflow-hidden bg-white shadow">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              {['Campaign Name', 'Source', 'Medium', 'Budget', 'Target City', 'Owner', 'Status'].map((header) => (
                <th key={header} className="px-4 py-3 text-left text-xs font-medium uppercase text-gray-500">{header}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {campaigns.map((campaign) => (
              <tr key={campaign.id}>
                <td className="px-4 py-3 text-sm text-gray-900">{campaign.name}</td>
                <td className="px-4 py-3 text-sm text-gray-900">{campaign.source}</td>
                <td className="px-4 py-3 text-sm text-gray-900">{campaign.medium}</td>
                <td className="px-4 py-3 text-sm text-gray-900">{campaign.budget}</td>
                <td className="px-4 py-3 text-sm text-gray-900">{campaign.targetCity}</td>
                <td className="px-4 py-3 text-sm text-gray-900">{campaign.owner}</td>
                <td className="px-4 py-3 text-sm text-gray-900">{campaign.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Campaigns;
