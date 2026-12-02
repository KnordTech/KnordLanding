import { getUtms } from './utm.js';

// Nityavali "Website form" lead source for the Knord workspace (Admin → Lead sources in Nityavali).
// The same address its ready-made embed (form.js, data-form="wf_b2e32336734776b6a07f") posts to; our own
// styled form posts here directly so it can say which product the enquiry is about. Must be https.
export const NITYAVALI_FORM_URL = 'https://knord.nityavali.com/api/public/lead-forms/wf_b2e32336734776b6a07f';

/**
 * Sends an enquiry to Nityavali. `product` ("Nityavali" or "MedOrbit") is written as the first line of the
 * lead's note, so the sales team sees at a glance which product the enquiry is for. If Nityavali cannot be
 * reached, falls back to the site's own /api/lead route, so no enquiry is lost.
 */
export async function postLead(fields, product) {
  const utms = getUtms();
  const message = [product ? `Product: ${product}` : null, fields.message || null].filter(Boolean).join('\n');
  const body = {
    name: fields.name,
    phone: fields.phone,
    email: fields.email,
    organization: fields.organization,
    city: fields.city,
    message,
    page: window.location.href,
    ...utms,
  };

  try {
    // text/plain keeps this a "simple" request (no CORS preflight), as Nityavali's own embed does
    const res = await fetch(NITYAVALI_FORM_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(body) });
    const data = await res.json().catch(() => ({}));
    if (res.ok && data.success) return data;
    if (res.status === 400) throw Object.assign(new Error(data.message || 'Please check your details and try again.'), { final: true });
    throw new Error(data.message || `Nityavali answered ${res.status}`);
  } catch (err) {
    if (err.final) throw err;
    return fallback({ ...fields, message }, utms);
  }
}

async function fallback(fields, utms) {
  const res = await fetch('/api/lead', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...fields, pageUrl: window.location.href, externalId: crypto.randomUUID(), ...utms }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Could not send your request. Please try again.');
  return data;
}
