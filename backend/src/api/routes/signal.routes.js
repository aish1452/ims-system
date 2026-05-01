import { rateLimiter } from '../../middleware/rateLimit.middleware.js';

export default async function (fastify) {
  fastify.post(
    '/signal',
    { preHandler: rateLimiter },
    async (request, reply) => {
      try {
        const { component_id, error, severity, timestamp } = request.body;

        // 🔥 strict validation
        if (!component_id || typeof component_id !== 'string') {
          return reply.code(400).send({ error: 'component_id is required' });
        }

        if (!error) {
          return reply.code(400).send({ error: 'error field is required' });
        }

        await fastify.ingestionService.sendSignal({
          component_id,
          error,
          severity: severity || 'low',
          timestamp: timestamp || new Date().toISOString(),
        });

        return reply.send({ status: 'queued' });
      } catch (err) {
        return reply.code(500).send({ error: err.message });
      }
    }
  );
}