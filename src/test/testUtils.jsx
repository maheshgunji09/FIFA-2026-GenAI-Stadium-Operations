/**
 * @fileoverview Shared test utilities and render helpers for StadiumAI.
 * Provides a custom render function with Router context for component testing.
 */
import { render } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';

/**
 * Custom render function that wraps components in a BrowserRouter.
 * Required for components that use react-router hooks (useNavigate, NavLink, etc.).
 * @param {React.ReactElement} ui - The component to render.
 * @param {Object} options - Additional render options from testing-library.
 * @returns {import('@testing-library/react').RenderResult}
 */
export function renderWithRouter(ui, options = {}) {
  return render(ui, {
    wrapper: ({ children }) => <BrowserRouter>{children}</BrowserRouter>,
    ...options,
  });
}

export { render };
