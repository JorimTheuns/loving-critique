import type { VercelRequest, VercelResponse } from '@vercel/node';
import { neon } from '@neondatabase/serverless';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const sql = neon(process.env.DATABASE_URL!);

  await sql`
    CREATE TABLE IF NOT EXISTS submissions (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      answers INTEGER[] NOT NULL,
      primary_love INTEGER NOT NULL,
      primary_crit INTEGER NOT NULL,
      secondary_love INTEGER NOT NULL,
      secondary_crit INTEGER NOT NULL,
      created_at TIMESTAMPTZ DEFAULT now()
    )
  `;

  return res.status(200).json({ ok: true, message: 'Table created' });
}
