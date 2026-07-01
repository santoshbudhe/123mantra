import { useEffect, useState } from 'react'
import logoPrimary from '../assets/branding/01-logo-primary.png'

const MIN_SPLASH_MS = 1500
const FADE_MS = 420

export function SplashScreen() {
  const [isReady, setIsReady] = useState(false)
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    let pageLoaded = document.readyState === 'complete'
    let minimumElapsed = false
    let fadeTimer: number | undefined

    const finishIfReady = () => {
      if (!pageLoaded || !minimumElapsed) return

      setIsReady(true)
      fadeTimer = window.setTimeout(() => {
        setIsVisible(false)
      }, FADE_MS)
    }

    const handleLoad = () => {
      pageLoaded = true
      finishIfReady()
    }

    const minimumTimer = window.setTimeout(() => {
      minimumElapsed = true
      finishIfReady()
    }, MIN_SPLASH_MS)

    if (pageLoaded) {
      finishIfReady()
    } else {
      window.addEventListener('load', handleLoad, { once: true })
    }

    return () => {
      window.clearTimeout(minimumTimer)
      if (fadeTimer) window.clearTimeout(fadeTimer)
      window.removeEventListener('load', handleLoad)
    }
  }, [])

  if (!isVisible) return null

  return (
    <div className={`splash-screen ${isReady ? 'splash-screen--leaving' : ''}`} role="status" aria-live="polite" aria-label="Loading 1-2-3 Mantra">
      <div className="splash-screen__corner splash-screen__corner--top" aria-hidden="true" />
      <div className="splash-screen__corner splash-screen__corner--bottom" aria-hidden="true" />
      <div className="splash-screen__dots splash-screen__dots--top" aria-hidden="true" />
      <div className="splash-screen__dots splash-screen__dots--bottom" aria-hidden="true" />

      <div className="splash-screen__content">
        <img src={logoPrimary} alt="1-2-3 Mantra" className="splash-screen__logo" />
        <div className="splash-screen__tagline">
          <span aria-hidden="true" />
          <p>Offline to Online</p>
          <span aria-hidden="true" />
        </div>
        <div className="splash-screen__spinner" aria-hidden="true" />
        <p className="splash-screen__loading">Loading your experience...</p>
      </div>
    </div>
  )
}
