export const POSTHOG_CONSENT_STORAGE_KEY = "jutem-posthog-consent"
export const OPEN_PRIVACY_SETTINGS_EVENT = "jutem:open-privacy-settings"

const projectKey = import.meta.env.VITE_POSTHOG_KEY?.trim()
const apiHost = import.meta.env.VITE_POSTHOG_HOST?.trim()

let client
let clientPromise
let lastPageviewUrl
let consentGranted = false

export function isPosthogConfigured() {
  return Boolean(projectKey && apiHost)
}

async function getPosthogClient() {
  if (!isPosthogConfigured()) {
    throw new Error("PostHog is not configured. Set VITE_POSTHOG_KEY and VITE_POSTHOG_HOST.")
  }

  if (!clientPromise) {
    clientPromise = import("posthog-js")
      .then(({ default: posthog }) => {
        posthog.init(projectKey, {
          api_host: apiHost,
          autocapture: false,
          capture_pageview: false,
          capture_pageleave: false,
          advanced_disable_flags: true,
          disable_session_recording: true,
          opt_out_capturing_by_default: true,
          opt_out_persistence_by_default: true,
          persistence: "localStorage",
        })
        client = posthog
        return posthog
      })
      .catch((error) => {
        clientPromise = undefined
        throw error
      })
  }

  return clientPromise
}

export async function enablePosthog() {
  consentGranted = true
  const posthog = await getPosthogClient()
  if (!consentGranted) return

  if (!posthog.has_opted_in_capturing()) {
    posthog.opt_in_capturing()
  }
  capturePageview()
}

export function disablePosthog() {
  consentGranted = false
  if (!client) return

  client.opt_out_capturing()
  lastPageviewUrl = undefined
}

export function capturePageview() {
  if (!consentGranted || !client?.has_opted_in_capturing()) return

  const currentUrl = window.location.href
  if (currentUrl === lastPageviewUrl) return

  lastPageviewUrl = currentUrl
  client.capture("$pageview", { $current_url: currentUrl })
}
