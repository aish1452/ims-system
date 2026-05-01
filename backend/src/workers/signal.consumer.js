import { consumer } from '../config/kafka.js';
import { workItemService } from '../services/workitem.service.js';
import { metricsService } from '../metrics/metrics.service.js';

export const startConsumer = async () => {
  await consumer.connect();

  await consumer.subscribe({ topic: 'signals', fromBeginning: false });

  await consumer.run({
    eachMessage: async ({ message }) => {
      try {
        const data = JSON.parse(message.value.toString());

        
        metricsService.increment();

        console.log(' Received:', data);

        const workItem = await workItemService.processSignal(data);

        console.log(' Linked to Work Item:', workItem.id);

      } catch (err) {
        console.error('Consumer error:', err);
      }
    }
  });
};