/** @type {import('jest').Config} */
export default {
  testEnvironment: 'jsdom',
  transform: { '^.+\\.(ts|tsx|js|jsx)$': 'babel-jest' },
  moduleNameMapper: { '\\.(css|less|scss|sass)$': '<rootDir>/src/__mocks__/styleMock.js' },
  testMatch: ['**/__tests__/**/*.test.(ts|tsx)'],
  testEnvironmentOptions: { customExportConditions: ['node', 'node-addons'] },
}
