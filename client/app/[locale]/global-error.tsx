'use client';

import { useEffect } from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log error to console
    console.error('Global error:', error);

    // TODO: Send to error monitoring service (Sentry, etc.)
  }, [error]);

  return (
    <html>
      <body>
        <div style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#faf9f6',
          padding: '1rem',
          fontFamily: 'system-ui, -apple-system, sans-serif'
        }}>
          <div style={{ maxWidth: '28rem', width: '100%', textAlign: 'center' }}>
            {/* Error Icon */}
            <div style={{
              margin: '0 auto 1.5rem',
              width: '5rem',
              height: '5rem',
              backgroundColor: '#fee2e2',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <AlertTriangle style={{ width: '2.5rem', height: '2.5rem', color: '#dc2626' }} />
            </div>

            {/* Error Message */}
            <h1 style={{
              fontSize: '1.5rem',
              fontWeight: 'bold',
              color: '#1a4d2e',
              marginBottom: '0.75rem'
            }}>
              Application Error
            </h1>
            <p style={{ color: '#4a6741', marginBottom: '2rem' }}>
              A critical error has occurred. Please try refreshing the page.
            </p>

            {/* Try Again Button */}
            <button
              onClick={reset}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
                padding: '0.75rem 1.5rem',
                backgroundColor: '#1a4d2e',
                color: 'white',
                borderRadius: '0.75rem',
                fontWeight: '600',
                border: 'none',
                cursor: 'pointer'
              }}
            >
              <RefreshCw style={{ width: '1.25rem', height: '1.25rem' }} />
              Try Again
            </button>
          </div>
        </div>
      </body>
    </html>
  );
}
