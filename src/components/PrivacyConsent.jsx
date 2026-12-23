import { useEffect, useState } from "react"
import {
  disablePosthog,
  enablePosthog,
  isPosthogConfigured,
  OPEN_PRIVACY_SETTINGS_EVENT,
  POSTHOG_CONSENT_STORAGE_KEY,
} from "../utils/posthog"
import "./PrivacyConsent.css"

function readConsent() {
  try {
    const savedConsent = window.localStorage.getItem(POSTHOG_CONSENT_STORAGE_KEY)
    return savedConsent === "accepted" || savedConsent === "rejected" ? savedConsent : null
  } catch (error) {
    console.error("Unable to read the analytics consent preference.", error)
    return null
  }
}

export default function PrivacyConsent() {
  const configured = isPosthogConfigured()
  const [consent, setConsent] = useState(readConsent)
  const [isOpen, setIsOpen] = useState(() => configured && !consent)
  const [errorMessage, setErrorMessage] = useState("")

  useEffect(() => {
    if (consent !== "accepted" || !configured) return

    enablePosthog().catch((error) => {
      console.error("Unable to initialize PostHog.", error)
    })
  }, [consent, configured])

  useEffect(() => {
    const openSettings = () => {
      setErrorMessage("")
      setIsOpen(true)
    }

    const syncConsent = (event) => {
      if (event.key !== POSTHOG_CONSENT_STORAGE_KEY) return

      const nextConsent = event.newValue === "accepted" || event.newValue === "rejected"
        ? event.newValue
        : null

      setConsent(nextConsent)
      setIsOpen(configured && !nextConsent)
      if (nextConsent === "accepted") {
        enablePosthog().catch((error) => {
          console.error("Unable to initialize PostHog.", error)
        })
      } else {
        disablePosthog()
      }
    }

    window.addEventListener(OPEN_PRIVACY_SETTINGS_EVENT, openSettings)
    window.addEventListener("storage", syncConsent)
    return () => {
      window.removeEventListener(OPEN_PRIVACY_SETTINGS_EVENT, openSettings)
      window.removeEventListener("storage", syncConsent)
    }
  }, [configured])

  const saveConsent = async (choice) => {
    setErrorMessage("")

    try {
      window.localStorage.setItem(POSTHOG_CONSENT_STORAGE_KEY, choice)
    } catch (error) {
      console.error("Unable to save the analytics consent preference.", error)
      setErrorMessage("Your choice could not be saved. Check your browser storage settings and try again.")
      return
    }

    setConsent(choice)

    if (choice === "accepted") {
      try {
        await enablePosthog()
      } catch (error) {
        console.error("Unable to initialize PostHog.", error)
        setErrorMessage("Analytics could not be started. Your preference is saved, and no analytics will be sent until it is working.")
        return
      }
    } else {
      disablePosthog()
    }

    setIsOpen(false)
  }

  if (!configured || !isOpen) return null

  return (
    <aside className="privacy-consent" aria-labelledby="privacy-consent-title">
      <div className="privacy-consent__copy">
        <h2 id="privacy-consent-title">Your privacy choices</h2>
        <p>
          We use PostHog to understand site visits and improve the website.
          Optional analytics runs only if you accept.
        </p>
        {consent && (
          <p className="privacy-consent__status" aria-live="polite">
            Analytics are currently {consent === "accepted" ? "on" : "off"}.
          </p>
        )}
        {errorMessage && (
          <p className="privacy-consent__error" role="alert">
            {errorMessage}
          </p>
        )}
      </div>
      <div className="privacy-consent__actions">
        <button type="button" onClick={() => saveConsent("accepted")}>
          Accept analytics
        </button>
        <button type="button" className="privacy-consent__reject" onClick={() => saveConsent("rejected")}>
          Reject optional analytics
        </button>
        {consent && (
          <button type="button" className="privacy-consent__close" onClick={() => setIsOpen(false)}>
            Close
          </button>
        )}
      </div>
    </aside>
  )
}
