import { producer } from '../config/kafka.js';

export const ingestionService = {
  async sendSignal(signal) {
    await producer.send({
      topic: 'signals',
      messages: [{ value: JSON.stringify(signal) }],
    });
  },
};