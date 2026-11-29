import type { FastifyInstance } from 'fastify'
import Fastify from 'fastify'
import { env } from './env.js'

export function buildApp(): FastifyInstance {
  const app = Fastify({
    logger: { level: env.LOG_LEVEL }
  })

  app.get('/health', async () => ({
    status: 'ok',
    uptime: Math.round(process.uptime())
  }))

  return app
}
