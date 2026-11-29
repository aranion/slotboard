import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'prisma/config'

const envFiles = [new URL('./.env', import.meta.url), new URL('../../.env', import.meta.url)]

for (const file of envFiles) {
  if (existsSync(file)) {
    process.loadEnvFile(fileURLToPath(file))
    break
  }
}

const fallbackUrl = 'postgresql://slotboard:slotboard@localhost:5432/slotboard?schema=public'

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: {
    path: 'prisma/migrations'
  },
  datasource: {
    url: process.env.DATABASE_URL ?? fallbackUrl
  }
})
