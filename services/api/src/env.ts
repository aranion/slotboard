import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { z } from 'zod'

const envFiles = [new URL('../.env', import.meta.url), new URL('../../../.env', import.meta.url)]

for (const file of envFiles) {
  if (existsSync(file)) {
    process.loadEnvFile(fileURLToPath(file))
    break
  }
}

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  HOST: z.string().default('0.0.0.0'),
  PORT: z.coerce.number().int().min(1).max(65535).default(4000),
  LOG_LEVEL: z.enum(['fatal', 'error', 'warn', 'info', 'debug', 'trace', 'silent']).default('info'),
  DATABASE_URL: z.string().min(1)
})

const parsed = envSchema.safeParse(process.env)

if (!parsed.success) {
  console.error(z.prettifyError(parsed.error))
  process.exit(1)
}

export const env = parsed.data
