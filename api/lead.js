import { submitLead } from '../lib/submitLead.js';

function readJson(req) {
  if (req.body && typeof req.body === 'object') return Promise.resolve(req.body);
  if (typeof req.body === 'string') {
    return Promise.resolve(req.body ? JSON.parse(req.body) : {});
  }
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on('data', (chunk) => chunks.push(chunk));
    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString() || '{}';
        resolve(JSON.parse(raw));
      } catch (err) {
        reject(err);
      }
    });
    req.on('error', reject);
  });
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const body = await readJson(req);
    // the site's own address, so Nityavali's allowed-websites check sees knordtechnologies.com
    const host = req.headers['x-forwarded-host'] || req.headers.host;
    const origin = req.headers.origin || (host ? `https://${host}` : undefined);
    const result = await submitLead(body, process.env, origin);
    return res.status(result.status).json(result.body);
  } catch {
    return res.status(400).json({ error: 'Invalid request.' });
  }
}
