import 'dotenv/config';
import cors from '@fastify/cors';
import fastify from 'fastify';
import { apiRouter } from './routes/index.js';

const app = fastify({
  logger: true
});

const port = Number(process.env.PORT ?? 4000);

await app.register(cors, {
  origin: true
});

// Register OpenAPI (Swagger) documentation
await app.register(apiRouter, { prefix: '/api' });

app.get('/', async () => {
  return {
    name: 'Artist Portfolio API',
    status: 'ok'
  };
});

await app.listen({ port, host: '0.0.0.0' });
