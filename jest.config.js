const nextJest = require('next/jest')

// Uses Next.js's built-in SWC transform (via next/jest) so TypeScript/JSX
// tests run with zero extra transform dependencies, and picks up the same
// tsconfig paths (@/...) the app uses.
const createJestConfig = nextJest({ dir: './' })

/** @type {import('jest').Config} */
const customJestConfig = {
  testEnvironment: 'node',
  // scripts/seo-contract uses node:test (ESM, no deps): run with pnpm seo:test.
  testPathIgnorePatterns: ['<rootDir>/node_modules/', '<rootDir>/.next/', '<rootDir>/scripts/seo-contract/'],
}

module.exports = createJestConfig(customJestConfig)
