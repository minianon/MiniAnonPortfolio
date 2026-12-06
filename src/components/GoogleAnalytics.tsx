'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import Script from 'next/script'
import Link from 'next/link'

type Gtag = (...args: unknown[]) => void
type AnalyticsWindow = Window & { gtag?: Gtag; dataLayer?: unknown[]; [key: string]: unknown }

const key = 'minianon-ga-consent'
const id = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID
const valid = !!id && /^G-[A-Z0-9]+$/.test(id)

export default function GoogleAnalytics() {
  const [choice, setChoice] = useState<'yes' | 'no' | null>(null)
  const [live, setLive] = useState(false)
  const path = usePathname()

  useEffect(() => {
    if (!valid || window.location.hostname !== 'minianon.in') return
    setLive(true)
    const stored = localStorage.getItem(key)
    if (stored === 'yes' || stored === 'no') setChoice(stored)
  }, [])

  useEffect(() => {
    if (!live || choice !== 'yes' || !id) return
    const w = window as unknown as AnalyticsWindow
    w['ga-disable-' + id] = false
    if (!w.gtag) {
      w.dataLayer = w.dataLayer || []
      w.gtag = (...args: unknown[]) => { w.dataLayer!.push(args) }
      w.gtag('js', new Date())
      w.gtag('config', id, { send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false })
    }
    w.gtag('event', 'page_view', { page_location: window.location.origin + path, page_title: document.title })
    function onClick(event: MouseEvent) {
      const target = event.target instanceof Element ? event.target.closest('a') : null
      if (!target) return
      const raw = target.getAttribute('href')
      if (!raw) return
      let kind: string | undefined
      if (raw === '/newsletter') kind = 'newsletter'
      else if (raw === '/mentor' || raw === '/topmate') kind = 'mentorship'
      else if (raw === '/toolkits') kind = 'toolkits'
      else if (raw === '/topmate-community') kind = 'community'
      else if (raw.startsWith('mailto:')) kind = 'contact'
      if (kind) w.gtag?.('event', 'portfolio_outbound_click', { destination_category: kind })
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [live, choice, path])

  function choose(value: 'yes' | 'no') {
    localStorage.setItem(key, value)
    if (id) (window as unknown as AnalyticsWindow)['ga-disable-' + id] = value === 'no'
    setChoice(value)
  }

  if (!live || !id) return null
  return (
    <>
      {choice === 'yes' && <Script src={'https://www.googletagmanager.com/gtag/js?id=' + id} strategy="afterInteractive" />}
      <aside aria-label="Optional analytics" className="fixed bottom-4 right-4 z-50 max-w-xs rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 p-3 text-xs shadow-md">
        {choice === null ? <>
          <p>Allow optional Google Analytics to help improve this portfolio? <Link href="/privacy" className="underline">Privacy details</Link></p>
          <div className="mt-2 flex gap-3"><button onClick={() => choose('yes')} className="underline">Allow</button><button onClick={() => choose('no')} className="underline">Decline</button></div>
        </> : <button onClick={() => setChoice(null)} className="underline">Analytics preferences</button>}
      </aside>
    </>
  )
}
