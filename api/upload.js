import { put } from '@vercel/blob';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const password = req.headers['x-admin-password'];
  if (!process.env.ADMIN_PASSWORD || password !== process.env.ADMIN_PASSWORD) {
    return res.status(401).json({ error: 'Unauthorized: Invalid Admin Password!' });
  }

  try {
    const chunks = [];
    for await (const chunk of req) {
      chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk);
    }
    const fileBuffer = Buffer.concat(chunks);

    if (!fileBuffer.length) {
      return res.status(400).json({ error: 'Empty file received' });
    }

    const rawName = req.query.filename || `memory-${Date.now()}.jpg`;
    const safeName = rawName.replace(/[^a-zA-Z0-9._-]/g, '_');

    const blob = await put(`memories/${Date.now()}-${safeName}`, fileBuffer, {
      access: 'public',
      contentType: 'image/jpeg',
    });

    return res.status(200).json(blob);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
