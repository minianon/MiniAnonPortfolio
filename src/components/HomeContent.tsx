import Link from 'next/link'
import DiagonalPattern from './DiagonalPattern'
import BannerSection from './BannerSection'
import ProfileHeader from './ProfileHeader'
import SectionBorder from './SectionBorder'
import ExperienceContent from './ExperienceContent'
import Reachout from './Reachout'
import { projects, featuredProjectIds } from '@/data/projects'
import { achievements, offerings, testimonials } from '@/data/highlights'
import { MasonryProjectCard } from './MasonryProjectCard'
import NeumorphButton from './NeumorphButton'
import { StatsStrip } from './Highlights'

const titleClass = "text-xl sm:text-2xl font-[family-name:var(--font-instrument-serif)] text-neutral-800 dark:text-neutral-100 mb-3"
const sectionClass = "px-4 sm:px-12 py-6 sm:py-8"
const mutedClass = "text-sm text-neutral-600 dark:text-neutral-400"
const featured = featuredProjectIds.flatMap(id => projects.filter(project => project.id === id))

function QuickLink({ href, title, description }: { href: string; title: string; description: string }) {
  const external = ['/mentor', '/toolkits', '/newsletter', '/topmate-community'].includes(href)
  return (
    <Link href={href} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined} className="group flex flex-col gap-1 border-b border-black/10 dark:border-white/10 py-3 no-underline hover:text-neutral-900 dark:hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2">
      <span className="flex justify-between gap-2 font-medium text-sm text-black/85 dark:text-white/90">{title}<span aria-hidden="true" className="text-neutral-400">↗</span></span>
      <span className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400">{description}</span>
    </Link>
  )
}

export default function NewHeroSection() {
  return (
    <div className="min-h-screen transition-colors duration-300 relative" style={{ fontFamily: 'var(--font-hk-grotesk)' }}>
      <div className="relative mx-auto max-w-4xl">
        <DiagonalPattern side="left" />
        <DiagonalPattern side="right" />
        <div className="mx-auto sm:w-[calc(100%-120px)] w-full max-w-4xl sm:px-0">
          <BannerSection bannerImage="/banner.gif" quote="Small steps, every day." compact />
          <ProfileHeader name="Tushar Bhardwaj" title="Software Engineer" profileImage="/profile-photo.svg" socialLinks={{
            twitter: "https://x.com/minianondev", github: "https://github.com/minianon", linkedin: "https://www.linkedin.com/in/minianon", resume: "/resume",
          }} />

          <main className="prose dark:prose-invert max-w-none text-base">
            <section id="about" aria-label="About me" className="px-4 sm:px-12 pt-5 pb-6">
              <p className="text-base sm:text-lg text-neutral-700 dark:text-neutral-300 leading-relaxed m-0">
                Hey, I’m Tushar, known online as <strong className="text-neutral-900 dark:text-white">Mini Anon</strong>. I&apos;m a software engineer and former Microsoft intern. I share what I learn about technology, careers and building products, and mentor people at different stages of their journey.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a href="#projects" className="no-underline"><NeumorphButton className="px-4 py-2 text-sm font-medium text-neutral-800 dark:text-white/90">View projects ↓</NeumorphButton></a>
                <a href="#resources" className="no-underline"><NeumorphButton className="px-4 py-2 text-sm font-medium text-neutral-800 dark:text-white/90">Resources &amp; mentorship ↓</NeumorphButton></a>
              </div>
              <div className="mt-6"><StatsStrip /></div>
            </section>
            <SectionBorder className="mt-0" />

            <section id="experience" className={sectionClass}>
              <h2 className={titleClass}>Experience &amp; achievements</h2>
              <ExperienceContent />
              <h3 className="text-sm font-medium text-neutral-700 dark:text-neutral-300 mt-4 mb-2">Recognition</h3>
              <ul className="m-0 list-none p-0 space-y-2">
                {achievements.filter(a => a.title !== 'Microsoft SWE Intern').map(item => (
                  <li key={item.title} className="text-sm text-neutral-700 dark:text-neutral-300 flex flex-col gap-1 sm:flex-row sm:justify-between sm:items-start py-2 border-b border-neutral-200/70 dark:border-neutral-800">
                    <div>{item.href ? <a className="font-medium hover:underline" href={item.href} target="_blank" rel="noopener noreferrer">{item.title} ↗</a> : <span className="font-medium">{item.title}</span>}
                    {item.detail && <p className="m-0 text-xs text-neutral-500 dark:text-neutral-400">{item.detail}</p>}</div>
                    {item.links && <div className="flex flex-wrap gap-2 text-xs text-neutral-500">{item.links.map(link => <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="hover:underline">{link.label} ↗</a>)}</div>}
                  </li>
                ))}
              </ul>
            </section>
            <SectionBorder className="mt-0" />

            <section id="projects" className={sectionClass}>
              <h2 className={titleClass}>Projects</h2>
              <p className={mutedClass}>A few of the products and tools I&apos;ve built.</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-3 group mt-4">
                {featured.map(project => <MasonryProjectCard key={project.id} project={project} />)}
              </div>
              <div className="mt-5 flex flex-wrap gap-4 text-sm">
                <Link href="/projects" className="underline underline-offset-4">All projects &amp; case studies →</Link>
              </div>
            </section>
            <SectionBorder className="mt-0" />

            <section id="resources" className={sectionClass}>
              <h2 className={titleClass}>Resources &amp; mentorship</h2>
              <p className={mutedClass}>Free learning material, original digital products and personalized guidance.</p>
              <div className="mt-3">
                <QuickLink title="Free developer resources" description="Interview playbooks, revision notes and career resources." href="/resources" />
                {offerings.filter(o => o.href === '/mentor' || o.href === '/toolkits').map(o => <QuickLink key={o.href} title={o.title} description={o.description} href={o.href} />)}

              </div>
              <p className="mt-4 text-sm text-neutral-500 dark:text-neutral-400">Read my <Link href="/blogs" className="underline underline-offset-4">articles and interview experiences</Link>.</p>
              {testimonials[0] && (
                <figure className="mt-6 rounded-lg border border-neutral-200 dark:border-neutral-800 p-4 m-0">
                  <blockquote className="text-sm text-neutral-700 dark:text-neutral-300 m-0 not-italic border-0 p-0">“{testimonials[0].quote}”</blockquote>
                  <figcaption className="mt-2 text-xs text-neutral-500">{testimonials[0].name} · {testimonials[0].date} · <Link href="/mentor" className="underline">More reviews on Topmate</Link></figcaption>
                </figure>
              )}
            </section>
            <SectionBorder className="mt-0" />

            <section id="connect" className={sectionClass}>
              <h2 className={titleClass}>Connect</h2>
              <p className={mutedClass}>Stay in touch, join the community or explore ways to work together.</p>
              <div className="mt-3">
                <QuickLink title="Mini Anon Weekly" description="Free email updates on technology, careers and products." href="/newsletter" />
                <QuickLink title="Mini Anon Community" description="Free and Pro membership options on Topmate." href="/topmate-community" />
                <QuickLink title="Collaborations" description="Brand partnerships and business enquiries." href="/media-kit" />
              </div>

            </section>
          </main>
          <nav aria-label="More links" className="px-4 sm:px-12 pt-3 pb-4 flex flex-wrap gap-x-4 gap-y-2 text-xs text-neutral-600 dark:text-neutral-400">
            <Link href="/uses" className="hover:underline">Setup</Link>
            <Link href="/now" className="hover:underline">Now</Link>
            <Link href="/youtube" className="hover:underline">YouTube</Link>
            <Link href="/sponsors" className="hover:underline">Support</Link>
            <Link href="/whatsapp" className="hover:underline">WhatsApp</Link>
            <Link href="/telegram" className="hover:underline">Telegram</Link>
            <Link href="/faq" className="hover:underline">FAQ</Link>
            <Link href="/privacy" className="hover:underline">Privacy</Link>
          </nav>
          <Reachout title="Elsewhere" subtitle="Find me on these platforms" />
        </div>
      </div>
    </div>
  )
}
