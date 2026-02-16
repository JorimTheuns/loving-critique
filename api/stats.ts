import type { VercelRequest, VercelResponse } from '@vercel/node';
import { neon } from '@neondatabase/serverless';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const sql = neon(process.env.DATABASE_URL!);

    const [countResult, primaryDist, secondaryDist, answerDist] = await Promise.all([
      sql`SELECT COUNT(*) as total FROM submissions`,

      sql`SELECT primary_love || '-' || primary_crit as cell, COUNT(*) as count
          FROM submissions GROUP BY primary_love, primary_crit`,

      sql`SELECT secondary_love || '-' || secondary_crit as cell, COUNT(*) as count
          FROM submissions GROUP BY secondary_love, secondary_crit`,

      // Per-question answer distribution: unnest the answers array
      sql`SELECT q.idx as question, q.val as answer, COUNT(*) as count
          FROM submissions s,
          LATERAL unnest(s.answers) WITH ORDINALITY AS q(val, idx)
          GROUP BY q.idx, q.val
          ORDER BY q.idx, q.val`,
    ]);

    return res.status(200).json({
      count: Number(countResult[0].total),
      primary: Object.fromEntries(primaryDist.map(r => [r.cell, Number(r.count)])),
      secondary: Object.fromEntries(secondaryDist.map(r => [r.cell, Number(r.count)])),
      questions: answerDist.map(r => ({
        question: Number(r.question),
        answer: Number(r.answer),
        count: Number(r.count),
      })),
    });
  } catch (err) {
    console.error('Stats error:', err);
    return res.status(500).json({ error: 'Failed to fetch stats' });
  }
}
