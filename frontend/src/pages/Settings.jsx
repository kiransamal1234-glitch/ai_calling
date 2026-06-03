import React, { useEffect, useState } from 'react';

const defaultSettings = {
  provider: 'Exotel',
  aiModel: 'Claude/OpenAI',
  emailSender: 'support@yourcrm.com',
  notificationEmail: 'admin@yourcrm.com',
  callbackWindow: '09:00-18:00',
  slaHours: '24',
  brandName: 'Call Center SaaS',
  apiAccess: true,
  mfaRequired: false,
};

const sections = [
  ['Provider Settings', 'provider', 'Configure Exotel, Twilio, WhatsApp, SMTP, webhook and API providers.'],
  ['AI Settings', 'aiModel', 'Configure AI prompt model, call scripts, summaries, and email drafts.'],
  ['Email Settings', 'emailSender', 'Configure sender identity and templates.'],
  ['Notification Settings', 'notificationEmail', 'Configure support, sales, and operations alerts.'],
  ['Callback Rules', 'callbackWindow', 'Configure automatic callback windows.'],
  ['SLA Rules', 'slaHours', 'Configure ticket SLA targets in hours.'],
  ['Branding', 'brandName', 'Configure tenant branding and white-label display name.'],
];

function Settings() {
  const [settings, setSettings] = useState(defaultSettings);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem('platformSettings');
    if (saved) {
      setSettings({ ...defaultSettings, ...JSON.parse(saved) });
    }
  }, []);

  const updateSetting = (field, value) => {
    setSettings((current) => ({ ...current, [field]: value }));
  };

  const saveSettings = (event) => {
    event.preventDefault();
    localStorage.setItem('platformSettings', JSON.stringify(settings));
    setMessage('Settings saved for this workspace.');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
        <p className="mt-2 text-gray-600">Provider, AI, email, notification, API, security, branding, callback, and SLA configuration.</p>
      </div>

      <form onSubmit={saveSettings} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {sections.map(([title, field, description]) => (
          <div key={field} className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold mb-2">{title}</h2>
            <p className="mb-4 text-sm text-gray-600">{description}</p>
            <input
              value={settings[field]}
              onChange={(event) => updateSetting(field, event.target.value)}
              className="w-full px-4 py-2 border rounded-lg"
            />
          </div>
        ))}

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold mb-2">API Settings</h2>
          <label className="flex items-center gap-3 text-sm text-gray-700">
            <input
              type="checkbox"
              checked={settings.apiAccess}
              onChange={(event) => updateSetting('apiAccess', event.target.checked)}
            />
            Enable tenant API access
          </label>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold mb-2">Security Settings</h2>
          <label className="flex items-center gap-3 text-sm text-gray-700">
            <input
              type="checkbox"
              checked={settings.mfaRequired}
              onChange={(event) => updateSetting('mfaRequired', event.target.checked)}
            />
            Require MFA for admins
          </label>
        </div>

        <div className="lg:col-span-2 flex items-center gap-4">
          <button className="bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700">Save Settings</button>
          {message && <span className="text-blue-800">{message}</span>}
        </div>
      </form>
    </div>
  );
}

export default Settings;
