import React, { useEffect, useState } from 'react';
import { analyticsService } from '../services/api';

function Dashboard() {
  const [stats, setStats] = useState({
    totalCalls: 0,
    totalLeads: 0,
    totalTickets: 0,
    activeAgents: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      const data = await analyticsService.getDashboard();
      setStats(data.data);
    } catch (error) {
      console.error('Error loading dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>

      {loading ? (
        <div className="text-center py-12">Loading...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-gray-500 text-sm font-medium">Total Calls</h3>
            <p className="mt-2 text-3xl font-bold text-gray-900">{stats.totalCalls}</p>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-gray-500 text-sm font-medium">Total Leads</h3>
            <p className="mt-2 text-3xl font-bold text-gray-900">{stats.totalLeads}</p>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-gray-500 text-sm font-medium">Open Tickets</h3>
            <p className="mt-2 text-3xl font-bold text-gray-900">{stats.totalTickets}</p>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-gray-500 text-sm font-medium">Active Agents</h3>
            <p className="mt-2 text-3xl font-bold text-gray-900">{stats.activeAgents}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;
