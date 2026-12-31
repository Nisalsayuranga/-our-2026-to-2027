import { put } from '@vercel/blob';

export const config = {
  api: {
    bodyParser: false,
  },
};

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const password = req.headers['x-admin-password'];
  if (!process.env.ADMIN_PASSWORD || password !== process.env.ADMIN_PASSWORD) {
    return res.status(401).json({ error: 'Unauthorized: Invalid Admin Password!' });
  }

  try {
    const rawName = req.query.filename || `memory-${Date.now()}.jpg`;
    const safeName = rawName.replace(/[^a-zA-Z0-9._-]/g, '_');
    const blob = await put(`memories/${Date.now()}-${safeName}`, req, {
      access: 'public',
    });
    return res.status(200).json(blob);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
