import type { FastifyInstance } from 'fastify'
import Fastify from 'fastify'
import { prisma } from './db.js'
import { env } from './env.js'

export function buildApp(): FastifyInstance {
  const app = Fastify({
    logger: { level: env.LOG_LEVEL }
  })

  app.get('/health/live', async () => ({
    status: 'ok',
    uptime: Math.round(process.uptime())
  }))

  app.get('/health', async (request, reply) => {
    try {
      await prisma.$queryRaw`SELECT 1`
      return { status: 'ok', uptime: Math.round(process.uptime()) }
    } catch (error) {
      request.log.error({ err: error }, 'database check failed')
      return reply.code(503).send({
        status: 'degraded',
        uptime: Math.round(process.uptime())
      })
    }
  })

  return app
}
