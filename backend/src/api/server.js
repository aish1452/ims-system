import Fastify from 'fastify';
import cors from '@fastify/cors';

// Routes
import signalRoutes from './routes/signal.routes.js';
import workItemRoutes from './routes/workitem.routes.js';
import dashboardRoutes from './routes/dashboard.routes.js';

// Controller
import { handleSignal } from './controllers/signal.controller.js';

// Services
import { ingestionService } from '../services/ingestion.service.js';
import { workItemService } from '../services/workitem.service.js';

// Config
import { connectMongo } from '../config/mongo.js';
import { initDB } from '../config/postgres.js';
import { producer } from '../config/kafka.js';

// Worker
import { startConsumer } from '../workers/signal.consumer.js';

// Metrics
import { metricsService } from '../metrics/metrics.service.js';

const app = Fastify({ logger: true });


// 🔥 Enable CORS (for frontend)
await app.register(cors, {
  origin: '*'
});


// 🔥 Inject dependencies
app.decorate('ingestionService', ingestionService);
app.decorate('workItemService', workItemService);
app.decorate('signalController', { handleSignal });
app.decorate('producer', producer); // IMPORTANT


// 🔥 Register routes
app.register(signalRoutes);
app.register(workItemRoutes);
app.register(dashboardRoutes);


// 🔥 Health check
app.get('/health', async () => {
  return { status: 'ok' };
});


// 🚀 START SERVER
const start = async () => {
  try {
    // DB connections
    await connectMongo();
    console.log('MongoDB connected');

    await initDB();
    console.log('Postgres initialized');

    // Kafka producer
    await producer.connect();
    console.log('Kafka producer connected');

    // Kafka consumer
    await startConsumer();
    console.log('Kafka consumer started');

    // 🔥 Start metrics logging
    metricsService.start();

    // Server
    await app.listen({ port: 3000, host: '0.0.0.0' });

    console.log('🚀 IMS Server running at http://localhost:3000');

  } catch (err) {
    console.error('❌ Startup error:', err);
    process.exit(1);
  }
};

start();