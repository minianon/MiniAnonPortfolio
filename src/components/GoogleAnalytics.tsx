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
      <aside aria-label="Optional analytics" className={`fixed left-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-[120] rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 shadow-lg ${choice === null ? "right-4 sm:right-auto sm:w-[340px] p-4 text-sm" : "max-w-[calc(100vw-2rem)] px-3 py-2 text-xs"}`}>
        {choice === null ? <>
          <p className="leading-relaxed">Allow optional Google Analytics to help improve this portfolio? <Link href="/privacy" className="underline underline-offset-2">Privacy details</Link></p>
          <div className="mt-3 flex gap-2"><button type="button" onClick={() => choose('yes')} className="min-h-10 flex-1 rounded-md border border-neutral-300 dark:border-neutral-600 px-3 font-medium hover:bg-neutral-100 dark:hover:bg-neutral-800">Allow</button><button type="button" onClick={() => choose('no')} className="min-h-10 flex-1 rounded-md border border-neutral-300 dark:border-neutral-600 px-3 font-medium hover:bg-neutral-100 dark:hover:bg-neutral-800">Decline</button></div>
        </> : <button type="button" onClick={() => setChoice(null)} className="underline underline-offset-2">Analytics preferences</button>}
      </aside>
    </>
  )
}
