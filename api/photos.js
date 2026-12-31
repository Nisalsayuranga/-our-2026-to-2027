import { list } from '@vercel/blob';

export default async function handler(req, res) {
  try {
    const { blobs } = await list({ prefix: 'memories/' });
    blobs.sort((a, b) => new Date(a.uploadedAt) - new Date(b.uploadedAt));
    return res.status(200).json({ photos: blobs });
  } catch (err) {
    return res.status(500).json({ error: err.message, photos: [] });
  }
}
