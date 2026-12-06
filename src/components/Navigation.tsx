'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useTheme } from 'next-themes'
import { ArrowLeft, Moon, Sun } from 'lucide-react'
import * as React from 'react'

export default function PageNavigation() {
  const { resolvedTheme, setTheme } = useTheme()
  const pathname = usePathname()
  const [mounted, setMounted] = React.useState(false)
  React.useEffect(() => { setMounted(true) }, [])
  const parent = pathname.startsWith('/projects/') ? { href: '/projects', label: 'All projects' } : pathname.startsWith('/blogs/') ? { href: '/blogs', label: 'All articles' } : null

  return (
    <nav aria-label="Page navigation" className="flex items-center justify-between gap-4 w-full text-sm">
      <div className="flex items-center flex-wrap gap-2 sm:gap-4">
        <Link href="/" className="inline-flex items-center gap-1 text-neutral-600 dark:text-neutral-300 hover:underline underline-offset-4"><ArrowLeft size={14} aria-hidden="true" /> Home</Link>
        {parent && <Link href={parent.href} className="text-neutral-600 dark:text-neutral-300 hover:underline underline-offset-4">{parent.label}</Link>}
      </div>
      {mounted && <button type="button" onClick={() => setTheme(resolvedTheme === 'light' ? 'dark' : 'light')} className="shrink-0 size-9 rounded-full bg-black/5 dark:bg-white/10 flex items-center justify-center hover:bg-black/10 dark:hover:bg-white/20" aria-label={resolvedTheme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}>
        {resolvedTheme === 'light' ? <Moon size={16} aria-hidden="true" /> : <Sun size={16} aria-hidden="true" />}
      </button>}
    </nav>
  )
}
