/**
 * @module main.tsx
 * Application entry point configuring Redux, React Query, Router, i18n, telemetry, and global error handling.
 */
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'react-hot-toast';
import './lib/i18n';
import { queryClient } from './lib/queryClient';
import { initTelemetry, Sentry } from './lib/sentry';
import { AppErrorBoundary } from './views/components/common/ErrorBoundary';
import { store } from './store';
import './index.css';
import App from './App';

initTelemetry();

if (typeof window !== 'undefined') {
  window.addEventListener('unhandledrejection', (event) => {
    Sentry.captureException(event.reason);
  });
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppErrorBoundary>
      <Provider store={store}>
        <QueryClientProvider client={queryClient}>
          <BrowserRouter>
            <App />
          </BrowserRouter>
          <Toaster
            position="top-center"
            toastOptions={{
              duration: 2400,
              style: {
                borderRadius: '14px',
                fontSize: '13px',
                fontWeight: 600,
              },
            }}
          />
        </QueryClientProvider>
      </Provider>
    </AppErrorBoundary>
  </StrictMode>
);
