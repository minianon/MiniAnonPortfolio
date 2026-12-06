import type { Metadata } from "next";
import { Instrument_Serif, Hanken_Grotesk } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider"
import { ScrollToTop } from "@/components/ui/ScrollAnimations"
import GradualBlur from "@/components/GradualBlur"
import GoogleAnalytics from "@/components/GoogleAnalytics"

const hkGrotesk = Hanken_Grotesk({
  weight: ['400'],
  style: 'normal',
  subsets: ['latin'],
  variable: '--font-hk-grotesk',
  display: 'swap',
})


const instrumentSerif = Instrument_Serif({
  weight: ['400'],
  style: 'normal',
  subsets: ['latin'],
  variable: '--font-instrument-serif'
})

export const metadata: Metadata = {
  metadataBase: new URL('https://minianon.in'),
  title: 'Tushar Bhardwaj (Mini Anon) | Software Engineer',
  description: 'Tushar Bhardwaj (Mini Anon), software engineer and former Microsoft intern. Explore software projects, free interview resources, career mentorship, digital toolkits and collaborations.',
  keywords: [
    'Tushar Bhardwaj',
    'Mini Anon',
    'minianon',
    'software engineer',
    'AI builder',
    'developer',
    'SaaS',
    'portfolio',
    'Microsoft intern',
    'full-stack developer',
    'interview preparation',
    'system design',
    'job alerts',
    'tech mentorship',
    'Topmate mentor',
  ],
  openGraph: {
    title: 'Tushar Bhardwaj — Mini Anon | Software Engineer',
    description: 'Software engineer, former Microsoft intern and mentor to 500+ developers. Projects, original toolkits, free learning resources and consultations.',
    url: 'https://minianon.in/',
    siteName: 'Tushar Bhardwaj — Mini Anon',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tushar Bhardwaj — Mini Anon | Software Engineer',
    description: 'Software engineer, former Microsoft intern and mentor to 500+ developers. Projects, original toolkits, free learning resources and consultations.',
    creator: '@minianondev',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

// Structured data so search engines can show a profile card for "Tushar Bhardwaj" / "Mini Anon"
const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': 'https://minianon.in/#person',
  name: 'Tushar Bhardwaj',
  alternateName: ['Mini Anon', 'minianon', 'minianondev'],
  url: 'https://minianon.in/',
  image: 'https://minianon.in/profile-photo.svg',
  jobTitle: 'Software Engineer',
  description: 'Tushar Bhardwaj, known online as Mini Anon, is a software engineer, former Microsoft intern, creator and mentor who shares developer resources and builds software products.',
  worksFor: { '@type': 'Organization', name: 'Vitti Capital' },
  knowsAbout: ['Software Engineering', 'Artificial Intelligence', 'Distributed Systems', 'Kubernetes', 'Full-stack Development', 'System Design'],
  sameAs: [
    'https://github.com/minianon',
    'https://www.linkedin.com/in/minianon',
    'https://x.com/minianondev',
    'https://medium.com/@minianon',
    'https://www.youtube.com/@minianondev',
    'https://topmate.io/tusharbhardwaj',
    'https://link.minianon.in/tusharbhardwaj',
  ],
}

const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': 'https://minianon.in/#website',
  name: 'Mini Anon',
  alternateName: 'Tushar Bhardwaj',
  url: 'https://minianon.in/',
  author: { '@id': 'https://minianon.in/#person' },
  inLanguage: 'en',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="google-site-verification" content="tMCNs2fgM6voEHBd3JsySffMFSiUCQDEFEF1iYI3-ZQ" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify([personJsonLd, websiteJsonLd]) }}
        />
      </head>
      <body className={`${hkGrotesk.className} ${instrumentSerif.variable}`} suppressHydrationWarning={true}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div className="relative z-10">
            {children}
          </div>
          <GradualBlur 
            position="bottom" 
            height="5rem" 
            target="page" 
            zIndex={1}
            strength={2}
            divCount={5}
          />
          <ScrollToTop />
          <GoogleAnalytics />
        </ThemeProvider>
       <script
          src="https://cdn.databuddy.cc/databuddy.js"
          data-client-id="2cYj0B5Uv0T4q70DhnoAc"
          data-enable-batching="true"
          async
  ></script>
      </body>
    </html>
  );
}
