import { defineConfig } from 'vitest/config'

// Kept separate from the framework's Vite config so unit tests don't boot framework plugins.
export default defineConfig({
  test: { include: ['**/*.test.ts'], exclude: ['**/node_modules/**', '**/dist/**', '**/e2e/**', '**/cypress/**'] },
})
