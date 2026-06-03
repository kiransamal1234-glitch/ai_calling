import React, { useEffect, useState } from 'react';
import { billingService } from '../services/api';

function Billing() {
  const [plans, setPlans] = useState([]);
  const [subscription, setSubscription] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadBillingInfo();
  }, []);

  const loadBillingInfo = async () => {
    try {
      setLoading(true);
      const plansData = await billingService.getPlans();
      setPlans(plansData.data);
    } catch (error) {
      console.error('Error loading billing plans:', error);
    }

    try {
      const subData = await billingService.getSubscription();
      setSubscription(subData.data);
    } catch (error) {
      setSubscription(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-900">Billing & Subscriptions</h1>

      {loading && <div className="bg-white rounded-lg shadow p-6 text-gray-600">Loading billing details...</div>}

      {subscription && (
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold mb-4">Current Plan</h2>
          <p className="text-gray-600">Plan: <strong>{subscription.planName}</strong></p>
          <p className="text-gray-600">Status: <strong>{subscription.status}</strong></p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((plan) => (
          <div key={plan.id} className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold">{plan.name}</h3>
            <p className="text-3xl font-bold text-gray-900 my-4">${plan.price}/mo</p>
            <ul className="space-y-2 text-sm text-gray-600 mb-6">
              <li>👥 {plan.agentLimit} Agents</li>
              <li>📞 {plan.leadLimit} Leads</li>
              <li>☎️ {plan.callsPerMonth} Calls/month</li>
            </ul>
            <button className="w-full bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
              {subscription?.planName === plan.name ? 'Current Plan' : 'Upgrade'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Billing;
