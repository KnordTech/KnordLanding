import { getUtms } from './utm.js';

/**
 * Sends an enquiry through the site's /api/lead route, which passes it to Nityavali's website form
 * (Knord workspace) server to server. `product` ("Nityavali" or "MedOrbit") is written as the first
 * line of the lead's note, so the sales team sees which product the enquiry is about.
 */
export async function postLead(fields, product) {
  const message = [product ? `Product: ${product}` : null, fields.message || null].filter(Boolean).join('\n');
  const res = await fetch('/api/lead', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...fields, message, product, pageUrl: window.location.href, externalId: crypto.randomUUID(), ...getUtms() }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Could not send your request. Please try again.');
  return data;
}
