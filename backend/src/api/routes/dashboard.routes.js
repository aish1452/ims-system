import pool from '../../config/postgres.js';
import redis from '../../config/redis.js';

export default async function (fastify) {
  fastify.get('/dashboard', async (req, reply) => {
    try {
      // 🔥 Try cache
      const cached = await redis.get('dashboard');

      if (cached) {
        console.log('⚡ Serving from cache');
        return JSON.parse(cached);
      }

      // 🔥 DB query (latest per component)
      const result = await pool.query(`
        SELECT DISTINCT ON (component_id) *
        FROM work_items
        ORDER BY component_id, id DESC
      `);

      // 🔥 Cache for short duration
      await redis.set('dashboard', JSON.stringify(result.rows), 'EX', 5);

      return result.rows;

    } catch (err) {
      console.error('Dashboard error:', err);
      return reply.code(500).send({ error: 'Dashboard failed' });
    }
  });
}