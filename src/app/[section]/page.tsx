import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { portfolioPages } from '@/data/portfolioPages'
import PageNavigation from '@/components/Navigation'

type Props = { params: Promise<{ section: string }> }
export const dynamicParams = false
export function generateStaticParams() { return Object.keys(portfolioPages).map(section => ({ section })) }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { section } = await params
  const page = portfolioPages[section]
  if (!page) return { title: 'Page not found', robots: { index: false } }
  return { title: page.title + ' | Tushar Bhardwaj (Mini Anon)', description: page.description, alternates: { canonical: '/' + section },
    openGraph: { title: page.title + ' | Mini Anon', description: page.description, url: '/' + section, type: 'website' },
    twitter: { card: 'summary_large_image', title: page.title + ' | Mini Anon', description: page.description } }
}
export default async function SitePage({ params }: Props) {
  const { section } = await params
  const page = portfolioPages[section]
  if (!page) notFound()
  return (
    <main className="mx-auto w-full max-w-[780px] px-6 sm:px-12 py-8 sm:py-12">
      <PageNavigation />
      <h1 className="mt-8 text-3xl sm:text-4xl font-[family-name:var(--font-instrument-serif)]">{page.title}</h1>
      <p className="mt-4 text-lg text-neutral-600 dark:text-neutral-300">{page.intro}</p>
      {page.groups.map(group => (
        <section key={group.heading} className="py-6 border-b border-neutral-200 dark:border-neutral-800">
          <h2 className="text-xl font-medium">{group.heading}</h2>
          <p className="mt-2 text-neutral-600 dark:text-neutral-300 leading-relaxed">{group.body}</p>
          {group.links && <div className="mt-3 flex flex-wrap gap-3">{group.links.map(link => link.href.startsWith("/") ? <Link key={link.href} href={link.href} className="text-sm underline underline-offset-4 hover:text-blue-600">{link.label} ↗</Link> : <a key={link.href} href={link.href} target={link.href.startsWith("mailto:") ? undefined : "_blank"} rel="noopener noreferrer" className="text-sm underline underline-offset-4 hover:text-blue-600">{link.label} ↗</a>)}</div>}
        </section>
      ))}
      <Link href="/" className="mt-8 inline-flex text-sm text-neutral-600 dark:text-neutral-300 hover:underline">← Back to portfolio</Link>
    </main>
  )
}
