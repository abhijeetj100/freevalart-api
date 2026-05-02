import type { FastifyPluginAsync } from 'fastify';

export const healthRouter: FastifyPluginAsync = async (app) => {
  app.get('/', async () => {
    return {
      status: 'ok',
      service: 'artist-portfolio-api',
      features: ['portfolio', 'blog', 'custom-orders', 'shop', 'classes']
    };
  });
};
