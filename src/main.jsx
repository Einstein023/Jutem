import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'lenis/dist/lenis.css'
import posthog from 'posthog-js'
import App from './App.jsx'

const posthogToken = import.meta.env.VITE_PUBLIC_POSTHOG_PROJECT_TOKEN
const posthogHost = import.meta.env.VITE_PUBLIC_POSTHOG_HOST

if (posthogToken && posthogHost) {
  posthog.init(posthogToken, {
    api_host: posthogHost,
    defaults: '2026-01-30',
    // Uncaught errors and unhandled rejections (window.onerror / onunhandledrejection)
    capture_exceptions: true,
    // Structured logs sent via posthog.logger only; console autocapture stays off
    logs: {
      serviceName: 'jutem-web',
      environment: import.meta.env.MODE,
    },
  })
  posthog.logger.info('app_started', { path: window.location.pathname })
} else if (import.meta.env.DEV) {
  const missing = !posthogToken
    ? 'VITE_PUBLIC_POSTHOG_PROJECT_TOKEN'
    : 'VITE_PUBLIC_POSTHOG_HOST'
  throw new Error(
    `${missing} variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once ${missing} is configured`,
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
