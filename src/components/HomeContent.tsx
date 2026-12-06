import Link from 'next/link'
import DiagonalPattern from './DiagonalPattern'
import BannerSection from './BannerSection'
import ProfileHeader from './ProfileHeader'
import ContentSection from './ContentSection'
import ContentParagraph from './ContentParagraph'
import SectionBorder from './SectionBorder'
import ExperienceContent from './ExperienceContent'
import Reachout from './Reachout'
import CallToAction from './CallToAction'
import ContributionsDisplay from './ContributionsDisplay'
import TechStackMarquee from './TechStackMarquee'
import { Reveal } from './Reveal'
import { projects } from '@/data/projects'
import { offerings } from '@/data/highlights'
import { MasonryProjectCard } from './MasonryProjectCard'
import { blogs } from '@/data/blogs'
import { BlogCard } from './BlogCard'
import { sponsors } from '@/data/sponsors'
import SponsorShowcase from './SponsorShowcase'
import { SponsorButtons } from './SponsorButton'
import NeumorphButton from './NeumorphButton'
import LazyMount from './LazyMount'
import { StatsStrip, FreeResources, Community, Testimonials } from './Highlights'
import { Recognition, Media, Philosophy } from './HighlightsStatic'

export default function NewHeroSection() {
  return (
    <div className="min-h-screen transition-colors duration-300 relative" style={{ fontFamily: 'var(--font-hk-grotesk)' }}>
      <div className="relative mx-auto max-w-4xl">
        {/* Diagonal Patterns */}
        <DiagonalPattern side="left" />
        <DiagonalPattern side="right" />
        
        {/* Main Content */}
        <div className="mx-auto sm:w-[calc(100%-120px)] w-full max-w-4xl sm:px-0">
          {/* Banner Section */}
          <div>
            <BannerSection 
              bannerImage="/banner.gif"
              quote="The best way to predict the future is to invent it."
            />
          </div>
          
          {/* Profile Header */}
          <div>
            <ProfileHeader 
              name="Tushar Bhardwaj"
              title="Software Engineer"
              profileImage="/pfp.jpeg"
              socialLinks={{
                twitter: "https://x.com/minianondev",
                github: "https://github.com/minianon",
                linkedin: "https://www.linkedin.com/in/minianon",
                resume: "/resume",
              }}
            />
          </div>
          
          {/* Content Prose */}
          <div className="prose dark:prose-invert max-w-none">
            <div className="text-base">
              {/* Current Role Section */}
              <div>
                <ContentSection
                  subtitle="Mini Anon"
                  title=''
                  className="mt-6"
                >
                  <div></div>
                </ContentSection>
              </div>
              
              <div>
                <SectionBorder className="mt-6" />
              </div>
              
              {/* About Section */}
              <div>
                <ContentSection className="pb-6 sm:pb-8 pt-4 sm:pt-6 px-2 sm:px-0">
                  <ContentParagraph className="mb-2 text-base sm:text-lg">
                    Hey, I’m Tushar Bhardwaj, known online as <span className="font-medium dark:text-white text-black">Mini Anon</span>. I&apos;m a software engineer with experience in full-stack development, AI and distributed systems. I previously interned with Microsoft&apos;s Azure Edge + Platform team.
                  </ContentParagraph>
                  <ContentParagraph className="mb-2 text-base sm:text-lg">
                    I share practical resources, write about technology and careers, and mentor developers, working professionals, creators and aspiring founders. Explore my projects, free learning resources or personalized guidance.
                  </ContentParagraph>
                </ContentSection>
              </div>

              {/* Stats Strip */}
              <div>
                <div className="sm:px-12 px-4 pb-6 sm:pb-8">
                  <StatsStrip />
                </div>
              </div>

              <div>
                <SectionBorder className="mt-6" />
              </div>

              {/* Learning and mentorship */}
              <Reveal delay={0.1}>
                <section aria-labelledby="offerings-title" className="sm:px-12 py-2">
                  <div className="px-4 mt-4 sm:mt-6 mb-4">
                    <h2 id="offerings-title" className="text-base sm:text-xl font-[family-name:var(--font-instrument-serif)] text-neutral-600 dark:text-neutral-400">Learn &amp; grow</h2>
                    <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">Practical resources and guidance for your next step.</p>
                  </div>
                  <div className="px-4 grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4 sm:mb-6">
                    {offerings.map((offering) => (
                      <a key={offering.href} href={offering.href} target="_blank" rel="noopener noreferrer"
                        className="group flex flex-col gap-1 rounded-lg border border-black/10 dark:border-white/10 bg-white dark:bg-zinc-900 p-4 no-underline hover:border-black/30 dark:hover:border-white/30 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2">
                        <div className="flex justify-between gap-2 text-sm font-medium text-black/85 dark:text-white/90">
                          <span>{offering.title}</span><span aria-hidden="true" className="text-neutral-400 group-hover:text-[#006FEE]">↗</span>
                        </div>
                        <p className="m-0 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400">{offering.description}</p>
                      </a>
                    ))}
                  </div>
                </section>
              </Reveal>

              <SectionBorder className="mt-0 pt-0" />

              <nav aria-label="More about me" className="px-4 sm:px-12 pb-6 flex flex-wrap gap-4 text-sm text-neutral-600 dark:text-neutral-400">
                <Link href="/media-kit" className="underline underline-offset-4">Collaborations &amp; media kit</Link>
                <Link href="/uses" className="underline underline-offset-4">Developer setup</Link>
                <Link href="/now" className="underline underline-offset-4">Now</Link>
                <Link href="/faq" className="underline underline-offset-4">FAQ</Link>
                <Link href="/privacy" className="underline underline-offset-4">Privacy</Link>
              </nav>

              {/* Experience Section */}
              <Reveal delay={0.1}>
                <div className="sm:px-12 py-2">
                  <h2 className="text-base sm:text-xl mb-3 opacity-20 mt-4 sm:mt-6 px-4 font-[family-name:var(--font-instrument-serif)]">Professional Experience</h2>
                  <div className="px-4">
                    <ExperienceContent />
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.05}>
                <SectionBorder className="mt-4" />
              </Reveal>

              {/* Proof of Work */}
              <Reveal delay={0.1}>
                <div className="sm:px-12 py-2">
                  <div className="px-4 mb-4 sm:mb-6 mt-4 sm:mt-6">
                    <h2 className="text-base sm:text-xl opacity-20 font-[family-name:var(--font-instrument-serif)]">Proof of Work</h2>
                  </div>
                  <div className="px-4">
                    <div className="grid grid-cols-1 gap-4 sm:gap-3 sm:grid-cols-2 group">
                      {projects.slice(0, 6).map((project) => (
                        <MasonryProjectCard key={project.id} project={project} />
                      ))}
                    </div>
                  </div>
                  <div className="px-4 flex justify-center mt-6 sm:mt-8 mb-4 sm:mb-6">
                    <Link href="/projects">
                      <NeumorphButton className="inline-flex items-center gap-1 px-4 py-2 text-xs sm:text-sm text-neutral-800 dark:text-white/80 hover:text-neutral-900 dark:hover:text-white">
                        <span>View All</span>
                        <span>→</span>
                      </NeumorphButton>
                    </Link>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.05}>
                <SectionBorder className="mt-0 pt-0" />
              </Reveal>

              {/* Watch Me Build */}
              <Reveal delay={0.1}>
                <Media />
              </Reveal>

              <Reveal delay={0.05}>
                <SectionBorder className="mt-0 pt-0" />
              </Reveal>

              {/* Recognition */}
              <Reveal delay={0.1}>
                <Recognition />
              </Reveal>

              <Reveal delay={0.05}>
                <SectionBorder className="mt-0 pt-0" />
              </Reveal>

              {/* Tech Stack Section */}
              <Reveal delay={0.1}>
                <div className="sm:px-12 mt-4 sm:mt-6 mb-4 sm:mb-6">
                  <div className="px-4">
                    <TechStackMarquee className="w-full" />
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.05}>
                <SectionBorder className="mt-0 pt-0" />
              </Reveal>

              {/* GitHub Contributions */}
              <Reveal delay={0.1}>
                <div className="sm:px-12 px-0 mt-4">
                  <h2 className="text-base font-[family-name:var(--font-instrument-serif)] sm:text-xl opacity-20 leading-relaxed -tracking-[0.01em] mb-4 px-4">
                    GitHub Contributions <span className="opacity-20">●</span> @minianon
                  </h2>
                  <div className="mb-4 sm:mb-6">
                    <LazyMount minHeight={180}>
                      <ContributionsDisplay
                        username="minianon"
                        variant="compact"
                        className="w-full"
                      />
                    </LazyMount>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.05}>
                <SectionBorder className="mt-0 pt-0" />
              </Reveal>

              {/* Insights Section */}
              <Reveal delay={0.1}>
                <div className="sm:px-12 py-2">
                  <div className="px-4 mb-4 sm:mb-6 mt-4 sm:mt-6">
                    <h2 className="text-base sm:text-xl opacity-20 font-[family-name:var(--font-instrument-serif)]">Insights</h2>
                  </div>
                  <div className="px-4">
                    <div className="space-y-0 group">
                      {blogs.slice(0, 3).map((blog) => (
                        <BlogCard key={blog.id} blog={blog} />
                      ))}
                    </div>
                  </div>
                  <div className="px-4 flex justify-center mt-6 sm:mt-8 mb-4 sm:mb-6">
                    <Link href="/blogs">
                      <NeumorphButton className="inline-flex items-center gap-1 px-4 py-2 text-xs sm:text-sm text-neutral-800 dark:text-white/80 hover:text-neutral-900 dark:hover:text-white">
                        <span>View More</span>
                        <span>→</span>
                      </NeumorphButton>
                    </Link>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.05}>
                <SectionBorder className="mt-0 pt-0" />
              </Reveal>

              {/* Interview Playbooks */}
              <Reveal delay={0.1}>
                <FreeResources />
              </Reveal>

              <Reveal delay={0.05}>
                <SectionBorder className="mt-0 pt-0" />
              </Reveal>

              {/* Community */}
              <Reveal delay={0.1}>
                <Community />
              </Reveal>

              <Reveal delay={0.05}>
                <SectionBorder className="mt-0 pt-0" />
              </Reveal>

              {/* Philosophy */}
              <Reveal delay={0.1}>
                <Philosophy />
              </Reveal>

              <Reveal delay={0.05}>
                <SectionBorder className="mt-0 pt-0" />
              </Reveal>

              {/* Sponsors Section */}
              <Reveal delay={0.1}>
                <div className="sm:px-12 py-2">
                  <div className="px-4 mb-4 sm:mb-6 mt-4 sm:mt-6 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <h2 className="text-base sm:text-xl opacity-20 font-[family-name:var(--font-instrument-serif)] m-0">Sponsors</h2>
                    <SponsorButtons className="sm:justify-end" />
                  </div>
                  <div className="px-4 mb-4 sm:mb-6">
                    <SponsorShowcase sponsors={sponsors} showEmptySlot={false} />
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.05}>
                <SectionBorder className="mt-0 pt-0" />
              </Reveal>

              {/* Testimonials */}
              <Reveal delay={0.1}>
                <LazyMount minHeight={460}>
                  <Testimonials />
                </LazyMount>
              </Reveal>

              <Reveal delay={0.05}>
                <SectionBorder className="mt-0 pt-0" />
              </Reveal>

              {/* call to action*/}
              <Reveal delay={0.1}>
                <div className="px-4 sm:px-12">
                  <CallToAction/>
                </div>
              </Reveal>
              
              <Reveal delay={0.05}>
                <SectionBorder className="mt-0 pt-0" />
              </Reveal>
              
              {/* Reachout Section */}
              <Reveal delay={0.1}>
                <div className="mt-4 sm:mt-6">
                  <Reachout 
                    title="Let's connect"
                    subtitle="Find me on these platforms"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
