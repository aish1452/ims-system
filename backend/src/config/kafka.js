import { Kafka } from 'kafkajs';

const kafka = new Kafka({
  clientId: 'ims',
  brokers: ['localhost:9092'],
});

export const producer = kafka.producer();
export const consumer = kafka.consumer({ groupId: 'ims-group' });

export default kafka;