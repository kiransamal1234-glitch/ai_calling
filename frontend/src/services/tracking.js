import api from './api';

const STORAGE_KEY = 'leadAttribution';
const VISITOR_KEY = 'visitorId';
const SESSION_KEY = 'sessionId';

const makeId = (prefix) => `${prefix}_${Math.random().toString(36).slice(2)}_${Date.now()}`;

const getDeviceType = () => {
  const width = window.innerWidth;
  if (width < 768) return 'mobile';
  if (width < 1024) return 'tablet';
  return 'desktop';
};

const getBrowser = () => {
  const ua = navigator.userAgent;
  if (ua.includes('Chrome')) return 'Chrome';
  if (ua.includes('Safari')) return 'Safari';
  if (ua.includes('Firefox')) return 'Firefox';
  if (ua.includes('Edg')) return 'Edge';
  return 'Unknown';
};

export const getAttribution = () => {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : {};
};

export const initTracking = async () => {
  const params = new URLSearchParams(window.location.search);
  const existing = getAttribution();
  const visitorId = localStorage.getItem(VISITOR_KEY) || makeId('visitor');
  const sessionId = sessionStorage.getItem(SESSION_KEY) || makeId('session');
  localStorage.setItem(VISITOR_KEY, visitorId);
  sessionStorage.setItem(SESSION_KEY, sessionId);

  const source = params.get('utm_source') || existing.source || document.referrer || 'direct';
  const attribution = {
    ...existing,
    visitorId,
    sessionId,
    source,
    medium: params.get('utm_medium') || existing.medium || 'website',
    campaignId: params.get('campaign_id') || existing.campaignId || '',
    smartLinkId: params.get('short_link_id') || existing.smartLinkId || '',
    utmSource: params.get('utm_source') || existing.utmSource || '',
    utmMedium: params.get('utm_medium') || existing.utmMedium || '',
    utmCampaign: params.get('utm_campaign') || existing.utmCampaign || '',
    utmTerm: params.get('utm_term') || existing.utmTerm || '',
    utmContent: params.get('utm_content') || existing.utmContent || '',
    referrer: document.referrer || existing.referrer || '',
    landingPageUrl: window.location.href,
    firstTouchSource: existing.firstTouchSource || source,
    lastTouchSource: source,
    deviceType: getDeviceType(),
    browser: getBrowser(),
    country: existing.country || '',
    city: existing.city || '',
  };

  localStorage.setItem(STORAGE_KEY, JSON.stringify(attribution));

  try {
    await api.post('/tracking/session', {
      visitorId,
      sessionId,
      firstTouchSource: attribution.firstTouchSource,
      lastTouchSource: attribution.lastTouchSource,
      referrer: attribution.referrer,
      entryPage: window.location.pathname,
      deviceType: attribution.deviceType,
      browser: attribution.browser,
      metadata: attribution,
    });
    await api.post('/tracking/page-view', {
      visitorId,
      sessionId,
      pageUrl: window.location.href,
      referrer: document.referrer,
      attribution,
    });
  } catch (error) {
    console.warn('Tracking capture failed:', error.message);
  }

  return attribution;
};
