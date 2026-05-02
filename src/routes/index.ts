import type { FastifyPluginAsync } from 'fastify';
import { healthRouter } from './health.js';

export const apiRouter: FastifyPluginAsync = async (app) => {
	await app.register(healthRouter, { prefix: '/health' });
};
