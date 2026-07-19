/**
 * @fileoverview Vitest test setup file.
 * Configures testing-library/jest-dom matchers and global test utilities.
 * Imported automatically by all test files via vitest config setupFiles.
 */
import '@testing-library/jest-dom';

// Suppress specific React rendering warnings in tests
const originalWarn = console.warn;
beforeEach(() => {
  console.warn = (...args) => {
    if (
      typeof args[0] === 'string' &&
      (args[0].includes('ReactDOM.render') || args[0].includes('act('))
    ) {
      return;
    }
    originalWarn(...args);
  };
});

afterEach(() => {
  console.warn = originalWarn;
});
