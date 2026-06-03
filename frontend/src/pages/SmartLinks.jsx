import React, { useEffect, useState } from 'react';
import { trackingService } from '../services/api';

function SmartLinks() {
  const [links, setLinks] = useState([]);
  const [pixels, setPixels] = useState([]);
  const [qrCodes, setQrCodes] = useState([]);
  const [message, setMessage] = useState('');
  const [form, setForm] = useState({
    slug: `campaign-${Date.now()}`,
    destinationUrl: 'http://localhost:3001/#lead-form',
    utmSource: 'facebook',
    utmMedium: 'paid_social',
    utmCampaign: 'june_admission_2026',
    status: 'active',
  });
  const [pixelForm, setPixelForm] = useState({
    name: 'Facebook Pixel',
    provider: 'facebook',
    pixelId: '',
    fireOnEvents: ['short_link_clicked', 'lead_form_submitted'],
  });

  const loadLinks = async () => {
    const [linksResponse, pixelsResponse, qrResponse] = await Promise.all([
      trackingService.getSmartLinks(),
      trackingService.getPixels(),
      trackingService.getQrCodes(),
    ]);
    setLinks(linksResponse.data);
    setPixels(pixelsResponse.data);
    setQrCodes(qrResponse.data);
  };

  useEffect(() => {
    loadLinks();
  }, []);

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const createLink = async (event) => {
    event.preventDefault();
    try {
      await trackingService.createSmartLink(form);
      setMessage('Smart link created successfully.');
      setForm((current) => ({ ...current, slug: `campaign-${Date.now()}` }));
      await loadLinks();
    } catch (error) {
      setMessage('Could not create smart link. Use a unique short URL slug.');
    }
  };

  const createQrCode = async (link) => {
    const response = await trackingService.createQrCode({
      smartLinkId: link.id,
      label: link.slug,
    });
    setQrCodes((current) => [response.data, ...current]);
    setMessage('QR code generated.');
  };

  const createPixel = async (event) => {
    event.preventDefault();
    await trackingService.createPixel(pixelForm);
    setPixelForm({ name: 'Facebook Pixel', provider: 'facebook', pixelId: '', fireOnEvents: ['short_link_clicked', 'lead_form_submitted'] });
    setMessage('Retargeting pixel saved.');
    await loadLinks();
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Smart Link Manager</h1>
        <p className="mt-2 text-gray-600">Create Switchy-style branded links with UTM tracking, QR readiness, pixels, A/B tests, and attribution.</p>
      </div>

      <form onSubmit={createLink} className="grid gap-4 bg-white p-6 shadow md:grid-cols-3">
        <input value={form.slug} onChange={(e) => updateField('slug', e.target.value)} className="rounded border px-3 py-2" placeholder="Custom short URL" />
        <input value={form.destinationUrl} onChange={(e) => updateField('destinationUrl', e.target.value)} className="rounded border px-3 py-2" placeholder="Destination URL" />
        <input value={form.utmCampaign} onChange={(e) => updateField('utmCampaign', e.target.value)} className="rounded border px-3 py-2" placeholder="UTM Campaign" />
        <input value={form.utmSource} onChange={(e) => updateField('utmSource', e.target.value)} className="rounded border px-3 py-2" placeholder="UTM Source" />
        <input value={form.utmMedium} onChange={(e) => updateField('utmMedium', e.target.value)} className="rounded border px-3 py-2" placeholder="UTM Medium" />
        <button className="rounded bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700">Create Link</button>
      </form>

      {message && <div className="bg-blue-50 text-blue-800 rounded-lg p-4">{message}</div>}

      <form onSubmit={createPixel} className="grid gap-4 bg-white p-6 shadow md:grid-cols-4">
        <input value={pixelForm.name} onChange={(e) => setPixelForm({ ...pixelForm, name: e.target.value })} className="rounded border px-3 py-2" placeholder="Pixel name" />
        <select value={pixelForm.provider} onChange={(e) => setPixelForm({ ...pixelForm, provider: e.target.value })} className="rounded border px-3 py-2">
          <option value="facebook">Facebook Pixel</option>
          <option value="google">Google Ads Pixel</option>
          <option value="linkedin">LinkedIn Insight Tag</option>
          <option value="tiktok">TikTok Pixel</option>
          <option value="custom">Custom Pixel</option>
        </select>
        <input value={pixelForm.pixelId} onChange={(e) => setPixelForm({ ...pixelForm, pixelId: e.target.value })} className="rounded border px-3 py-2" placeholder="Pixel ID" />
        <button className="rounded bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700">Save Pixel</button>
      </form>

      <div className="overflow-hidden bg-white shadow">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              {['Short Link', 'Destination URL', 'Campaign', 'Clicks', 'Unique Visitors', 'Leads', 'Conversion', 'Source', 'Status', 'Created Date', 'Actions'].map((header) => (
                <th key={header} className="px-4 py-3 text-left text-xs font-medium uppercase text-gray-500">{header}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {links.map((link) => (
              <tr key={link.id}>
                <td className="px-4 py-3 text-sm text-blue-700">/r/{link.slug}</td>
                <td className="px-4 py-3 text-sm text-gray-900">{link.destinationUrl}</td>
                <td className="px-4 py-3 text-sm text-gray-900">{link.utmCampaign}</td>
                <td className="px-4 py-3 text-sm text-gray-900">{link.clicks}</td>
                <td className="px-4 py-3 text-sm text-gray-900">{link.uniqueVisitors}</td>
                <td className="px-4 py-3 text-sm text-gray-900">{link.leadsGenerated}</td>
                <td className="px-4 py-3 text-sm text-gray-900">{link.conversionRate}%</td>
                <td className="px-4 py-3 text-sm text-gray-900">{link.utmSource}</td>
                <td className="px-4 py-3 text-sm text-gray-900">{link.status}</td>
                <td className="px-4 py-3 text-sm text-gray-900">{new Date(link.createdAt).toLocaleDateString()}</td>
                <td className="px-4 py-3 text-sm">
                  <button onClick={() => createQrCode(link)} className="text-blue-700 hover:text-blue-900">Generate QR</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="bg-white p-6 shadow">
          <h2 className="text-lg font-semibold">Generated QR Codes</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {qrCodes.map((qr) => (
              <div key={qr.id} className="rounded border p-3">
                {qr.svg ? (
                  <div className="h-32 w-32" dangerouslySetInnerHTML={{ __html: qr.svg }} />
                ) : (
                  <div className="flex h-32 w-32 items-center justify-center bg-gray-100 text-sm text-gray-500">QR saved</div>
                )}
                <p className="mt-2 text-sm text-gray-700">{qr.label || qr.smartLinkId}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-white p-6 shadow">
          <h2 className="text-lg font-semibold">Retargeting Pixels</h2>
          <div className="mt-4 divide-y">
            {pixels.map((pixel) => (
              <div key={pixel.id} className="py-3 text-sm">
                <p className="font-medium text-gray-900">{pixel.name}</p>
                <p className="text-gray-600">{pixel.provider} · {pixel.pixelId || 'No ID set'} · {pixel.status}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default SmartLinks;
