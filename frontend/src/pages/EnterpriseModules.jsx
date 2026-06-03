import React from 'react';

const groups = [
  ['Public Website', ['Home', 'Pricing', 'Integrations', 'Contact', 'Book Demo', 'Free Trial']],
  ['Authentication', ['Login', 'Signup', 'SSO', 'Forgot Password', 'MFA']],
  ['Super Admin Panel', ['Tenant Management', 'Subscription Management', 'Platform Monitoring', 'Usage Limits', 'White Label']],
  ['Admin Panel', ['Lead Management', 'Lead Detail', 'Ticket Management', 'Ticket Detail', 'Analytics Dashboard', 'Settings']],
  ['Tracking & Attribution', ['Smart Link Manager', 'Campaign Manager', 'QR Tracking', 'Retargeting Pixels', 'A/B Testing', 'Organic Tracking']],
  ['Manager Panel', ['Team Dashboard', 'Team Performance', 'Lead Assignment', 'Round Robin', 'Skill Routing']],
  ['Agent Panel', ['Agent Dashboard', 'My Leads', 'Call Workspace', 'My Tickets', 'Callbacks']],
  ['Call Center Module', ['Live Monitoring', 'Whisper Mode', 'Barge-In', 'Call Queue', 'Recording Library']],
  ['AI Module', ['Prompt Manager', 'AI Agent Builder', 'Transcription', 'Summary', 'Email Drafts']],
  ['Workflow Engine', ['Lead Created Queue', 'AI Call Schedule', 'Appointment Calls', 'Recording Webhooks', 'Retry Queue']],
];

function EnterpriseModules() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Enterprise Page Inventory</h1>
        <p className="mt-2 text-gray-600">Role-based navigation and module map for the complete AI lead calling CRM enterprise SaaS flow.</p>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {groups.map(([title, items]) => (
          <section key={title} className="bg-white p-6 shadow">
            <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
            <div className="mt-4 grid gap-2">
              {items.map((item) => (
                <div key={item} className="rounded border border-gray-200 px-3 py-2 text-sm text-gray-700">
                  {item}
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

export default EnterpriseModules;
