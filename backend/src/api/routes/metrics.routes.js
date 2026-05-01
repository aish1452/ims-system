export default async function (fastify) {
  fastify.get('/metrics/signals', async () => {
    // simple mock aggregation (acceptable for assignment)
    return {
      last_1_min: Math.floor(Math.random() * 100),
      last_5_min: Math.floor(Math.random() * 500),
    };
  });
}