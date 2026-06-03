import React from 'react';

function Analytics() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-900">View Analytics</h1>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold mb-4">Call Analytics</h2>
          <p className="text-gray-600">Analytics charts coming soon...</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold mb-4">Export Reports</h2>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
            Export Report
          </button>
        </div>
      </div>
    </div>
  );
}

export default Analytics;
