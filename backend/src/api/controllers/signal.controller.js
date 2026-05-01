export const handleSignal = async (req, reply) => {
  try {
    const { component_id, error, severity } = req.body;

    // 🔒 Validation
    if (!component_id) {
      return reply.code(400).send({
        error: 'component_id is required'
      });
    }

    console.log('📥 Received signal:', req.body);

    // 🔥 Try Kafka first (async pipeline)
    try {
      const producer = req.server.producer;

      if (producer) {
        await producer.send({
          topic: 'signals',
          messages: [
            {
              value: JSON.stringify({
                component_id,
                error,
                severity,
                timestamp: new Date().toISOString()
              })
            }
          ]
        });

        console.log('📤 Sent to Kafka');
      } else {
        throw new Error('Producer not available');
      }

    } catch (kafkaErr) {
      console.log('⚠️ Kafka failed, using fallback');

      // 🔥 Fallback → direct processing
      await req.server.workItemService.processSignal({
        component_id,
        error,
        severity,
        timestamp: new Date().toISOString()
      });
    }

    return {
      status: 'accepted',
      message: 'Signal received successfully'
    };

  } catch (err) {
    console.error('Signal error:', err);

    return reply.code(500).send({
      error: 'Failed to process signal'
    });
  }
};