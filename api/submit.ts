import type { VercelRequest, VercelResponse } from '@vercel/node';
import { neon } from '@neondatabase/serverless';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { answers, primaryLove, primaryCrit, secondaryLove, secondaryCrit } = req.body;

    if (!Array.isArray(answers) || answers.length !== 12) {
      return res.status(400).json({ error: 'Invalid answers' });
    }

    const sql = neon(process.env.DATABASE_URL!);

    const result = await sql`
      INSERT INTO submissions (answers, primary_love, primary_crit, secondary_love, secondary_crit)
      VALUES (${answers}, ${primaryLove}, ${primaryCrit}, ${secondaryLove}, ${secondaryCrit})
      RETURNING id
    `;

    return res.status(200).json({ ok: true, id: result[0].id });
  } catch (err) {
    console.error('Submission error:', err);
    return res.status(500).json({ error: 'Failed to save' });
  }
}
