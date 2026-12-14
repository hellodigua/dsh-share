import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  resolve: {
    alias: [{
      find: /^@deepseek-ai\/dsh-client-ui-primitives(?:\/client)?$/,
      replacement: fileURLToPath(
        new URL('./tests/stubs/dsh-client-ui-primitives.ts', import.meta.url),
      ),
    }],
  },
})
