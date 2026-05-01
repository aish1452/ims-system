export default async function (fastify) {
  fastify.put('/workitem/:id/state', async (req, reply) => {
    try {
      const updated = await fastify.workItemService.updateState(
        req.params.id,
        req.body
      );

      return updated;
    } catch (err) {
      return reply.code(400).send({ error: err.message });
    }
  });
}