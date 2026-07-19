import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import ErrorBoundary from './components/ErrorBoundary.jsx';
import Layout from './components/Layout.jsx';

/**
 * @fileoverview Root application component for StadiumAI.
 * 
 * Uses React.lazy for code-splitting the three main views
 * (Landing, Fan, Staff) to optimize initial bundle size and
 * loading performance for 50,000+ concurrent mobile users.
 * 
 * ErrorBoundary wraps the entire app tree to prevent unhandled
 * errors from crashing the application.
 */

// Lazy-loaded page components for code splitting (Efficiency optimization)
const LandingPage = lazy(() => import('./pages/LandingPage.jsx'));
const FanView = lazy(() => import('./pages/FanView.jsx'));
const StaffView = lazy(() => import('./pages/StaffView.jsx'));

/**
 * Loading fallback component displayed during lazy chunk loading.
 * @returns {JSX.Element}
 */
function LoadingFallback() {
  return (
    <div
      role="status"
      aria-label="Loading application"
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        background: '#0a0e17',
        color: '#3b82f6',
        fontSize: '1rem',
        fontWeight: 600,
        gap: '0.75rem',
      }}
    >
      <div style={{
        width: 20, height: 20,
        border: '3px solid rgba(59,130,246,0.2)',
        borderTopColor: '#3b82f6',
        borderRadius: '50%',
        animation: 'spin 0.8s linear infinite',
      }} />
      Loading StadiumAI...
    </div>
  );
}

/**
 * App - Root component that configures routing and error handling.
 * 
 * Routes:
 * - `/` — Landing page with role selection
 * - `/fan` — Fan Companion view (navigation, chat, queues, transport)
 * - `/staff` — Staff Command Dashboard (ops, incidents, AI, sustainability)
 * - `*` — Redirect to landing page
 * 
 * @component
 * @returns {JSX.Element} The application router tree.
 */
export default function App() {
  return (
    <ErrorBoundary>
      <Suspense fallback={<LoadingFallback />}>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route element={<Layout />}>
            <Route path="/fan" element={<FanView />} />
            <Route path="/staff" element={<StaffView />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </ErrorBoundary>
  );
}
