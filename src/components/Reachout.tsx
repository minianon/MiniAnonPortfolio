'use client'
import Image from "next/image";
import Link from "next/link";
import { FaGithub, FaLink, FaLinkedin, FaPaperclip, FaXTwitter, FaYoutube } from "react-icons/fa6";
import { IoMdMail } from "react-icons/io";
import NeumorphButton from "./NeumorphButton";
import { VisitorCount } from "./VisitorCount";
import { Tooltip } from "./ui/tooltip-card";

interface ReachoutProps {
  title?: string
  subtitle?: string
  socialLinks?: {
    twitter?: string
    youtube?: string
    resume?: string
    github?: string
    linkedin?: string
    mail?: string
    links?: string
  }
}

export default function Reachout({
  title = "Let's connect",
  subtitle = "Find me on these platforms",
  socialLinks = {
    twitter: "https://x.com/minianondev",
    youtube: "https://www.youtube.com/@minianondev",
    github: "https://github.com/minianon",
    linkedin: "https://www.linkedin.com/in/minianon",
    resume: "/resume",
    mail: "mailto:tusharbhardwaj2617@gmail.com",
    links: "https://link.minianon.in/tusharbhardwaj",
  }
}: ReachoutProps) {
  return (
    <div className="sm:px-12 px-4 pb-24 sm:pb-28">
      <div className="text-center sm:text-left w-full">
        <div className="mb-4 sm:mb-6">
          <h2 className="font-[family-name:var(--font-instrument-serif)] text-lg sm:text-xl mb-2 text-neutral-800 dark:text-neutral-100 mt-4 sm:mt-6">
            {title}
          </h2>
          <p className="text-neutral-600 dark:text-neutral-400 text-sm mb-3 sm:mb-4">
           {subtitle}
          </p>
        </div>
        
        <div className="flex flex-wrap justify-center sm:justify-start gap-3 sm:gap-4">
          {socialLinks.github && (
            <Tooltip
              content={
                <div className="w-[300px] sm:w-[340px]">
                  <div className="rounded-2xl border border-neutral-200 bg-white px-4 py-3 dark:border-neutral-800 dark:bg-neutral-900">
                    <div className="flex items-center gap-3">
                      <Image
                        src="/profile-photo.svg"
                        alt="Tushar Bhardwaj"
                        width={56}
                        height={56}
                        className="h-14 w-14 rounded-full object-cover"
                      />
                      <div>
                        <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-50">
                          Tushar Bhardwaj
                        </p>
                        <p className="text-xs text-neutral-500 dark:text-neutral-400">
                          @minianon • he/him
                        </p>
                      </div>
                    </div>
                    <p className="mt-3 text-xs text-neutral-600 dark:text-neutral-400">
                      work learn improve
                    </p>
                    <p className="mt-2 text-xs text-neutral-500 dark:text-neutral-500">
                      226 followers · 11 following
                    </p>
                  </div>
                </div>
              }
            >
              <a
                className="touch-manipulation active:opacity-75"
                href={socialLinks.github}
                aria-label="GitHub"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  WebkitTapHighlightColor: "transparent",
                  WebkitTouchCallout: "none",
                  WebkitUserSelect: "none",
                  userSelect: "none",
                }}
              >
                <NeumorphButton className="flex items-center gap-1.5 sm:gap-2 px-3 py-2 sm:px-3 sm:py-2">
                  <FaGithub className="text-[20px] sm:text-[18px] text-neutral-800 dark:text-white/80 shrink-0" />
                  <span className="hidden sm:inline text-sm font-medium text-neutral-800 dark:text-white/80">
                    GitHub
                  </span>
                </NeumorphButton>
              </a>
            </Tooltip>
          )}
          
          {socialLinks.twitter && (
            <Tooltip
              content={
                <Image
                  width={1206}
                  height={1220}
                  src="/twitter.png"
                  alt="Twitter"
                  className="rounded-sm max-w-full h-auto"
                  unoptimized
                />
              }
            >
              <a
                className="touch-manipulation active:opacity-75"
                href={socialLinks.twitter}
                aria-label="X"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  WebkitTapHighlightColor: "transparent",
                  WebkitTouchCallout: "none",
                  WebkitUserSelect: "none",
                  userSelect: "none",
                }}
              >
                <NeumorphButton className="flex items-center gap-1.5 sm:gap-2 px-3 py-2 sm:px-3 sm:py-2">
                  <FaXTwitter className="text-[20px] sm:text-[18px] text-neutral-800 dark:text-white/80 shrink-0" />
                  <span className="hidden sm:inline text-sm font-medium text-neutral-800 dark:text-white/80">
                    X
                  </span>
                </NeumorphButton>
              </a>
            </Tooltip>
          )}
          
          {socialLinks.linkedin && (
            <Tooltip
              content={
                <Image
                  width={1596}
                  height={1108}
                  src="/linkedin.png"
                  alt="LinkedIn"
                  className="rounded-sm max-w-full h-auto"
                  unoptimized
                />
              }
            >
              <a
                className="touch-manipulation active:opacity-75"
                href={socialLinks.linkedin}
                aria-label="LinkedIn"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  WebkitTapHighlightColor: "transparent",
                  WebkitTouchCallout: "none",
                  WebkitUserSelect: "none",
                  userSelect: "none",
                }}
              >
                <NeumorphButton className="flex items-center gap-1.5 sm:gap-2 px-3 py-2 sm:px-3 sm:py-2">
                  <FaLinkedin className="text-[20px] sm:text-[18px] text-neutral-800 dark:text-white/80 shrink-0" />
                  <span className="hidden sm:inline text-sm font-medium text-neutral-800 dark:text-white/80">
                    LinkedIn
                  </span>
                </NeumorphButton>
              </a>
            </Tooltip>
          )}

          {socialLinks.youtube && (
            <Tooltip content="Product walkthroughs and technology videos" padded>
              <a className="touch-manipulation active:opacity-75" href={socialLinks.youtube} aria-label="YouTube" target="_blank" rel="noopener noreferrer">
                <NeumorphButton className="flex items-center gap-1.5 sm:gap-2 px-3 py-2">
                  <FaYoutube className="text-[20px] sm:text-[18px] text-neutral-800 dark:text-white/80 shrink-0" />
                  <span className="hidden sm:inline text-sm font-medium text-neutral-800 dark:text-white/80">YouTube</span>
                </NeumorphButton>
              </a>
            </Tooltip>
          )}

          {socialLinks.mail && (
            <Tooltip content="tusharbhardwaj2617@gmail.com" padded>
              <a
                className="touch-manipulation active:opacity-75"
                href={socialLinks.mail}
                aria-label="Mail"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  WebkitTapHighlightColor: "transparent",
                  WebkitTouchCallout: "none",
                  WebkitUserSelect: "none",
                  userSelect: "none",
                }}
              >
                <NeumorphButton className="flex items-center gap-1.5 sm:gap-2 px-3 py-2 sm:px-3 sm:py-2">
                  <IoMdMail className="text-[20px] sm:text-[18px] text-neutral-800 dark:text-white/80 shrink-0" />
                  <span className="hidden sm:inline text-sm font-medium text-neutral-800 dark:text-white/80">
                    Mail
                  </span>
                </NeumorphButton>
              </a>
            </Tooltip>
          )}
          
          {socialLinks.resume && (
            <Tooltip content="View my resume" padded>
              <a
                className="touch-manipulation active:opacity-75"
                href={socialLinks.resume}
                aria-label="Resume"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  WebkitTapHighlightColor: "transparent",
                  WebkitTouchCallout: "none",
                  WebkitUserSelect: "none",
                  userSelect: "none",
                }}
              >
                <NeumorphButton className="flex items-center gap-1.5 sm:gap-2 px-3 py-2 sm:px-3 sm:py-2">
                  <FaPaperclip className="text-[20px] sm:text-[18px] text-neutral-800 dark:text-white/80 shrink-0" />
                  <span className="hidden sm:inline text-sm font-medium text-neutral-800 dark:text-white/80">
                    Resume
                  </span>
                </NeumorphButton>
              </a>
            </Tooltip>
          )}

          {socialLinks.links && (
            <Tooltip content="Find me everywhere — all my links in one place" padded>
              <a
                className="touch-manipulation active:opacity-75"
                href={socialLinks.links}
                aria-label="All links"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  WebkitTapHighlightColor: "transparent",
                  WebkitTouchCallout: "none",
                  WebkitUserSelect: "none",
                  userSelect: "none",
                }}
              >
                <NeumorphButton className="flex items-center gap-1.5 sm:gap-2 px-3 py-2 sm:px-3 sm:py-2">
                  <FaLink className="text-[20px] sm:text-[18px] text-neutral-800 dark:text-white/80 shrink-0" />
                  <span className="hidden sm:inline text-sm font-medium text-neutral-800 dark:text-white/80">
                    All links
                  </span>
                </NeumorphButton>
              </a>
            </Tooltip>
          )}
        </div>
        
        <nav aria-label="More about me" className="mt-5 flex flex-wrap justify-center sm:justify-start gap-x-4 gap-y-2 text-xs text-neutral-600 dark:text-neutral-400">
          <Link href="/uses" className="hover:underline">Developer setup</Link>
          <Link href="/now" className="hover:underline">Now</Link>
          <Link href="/sponsors" className="hover:underline">Support my work</Link>
          <Link href="/faq" className="hover:underline">FAQ</Link>
          <Link href="/privacy" className="hover:underline">Privacy</Link>
        </nav>

        {/* Footer Section */}
        <div className="mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-gray-200 dark:border-gray-800">
          <div className="flex flex-col items-center space-y-2 sm:flex-row sm:justify-between sm:items-center sm:space-y-0 text-center sm:text-left">
            <div className="text-sm sm:text-md dark:text-white/40 text-black/40">
              © {new Date().getFullYear()} Tushar Bhardwaj.
            </div>
            <VisitorCount className="text-sm sm:text-md dark:text-white/40 text-black/40" />
          </div>
        </div>
      </div>
    </div>
  )
}
