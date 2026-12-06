import type { Metadata } from "next"
import NewHeroSection from "@/components/HomeContent"

export const metadata: Metadata = {
  alternates: { canonical: '/' },
}

const profileJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  '@id': 'https://minianon.in/#profile',
  url: 'https://minianon.in/',
  name: 'Tushar Bhardwaj (Mini Anon) | Software Engineer',
  isPartOf: { '@id': 'https://minianon.in/#website' },
  mainEntity: { '@id': 'https://minianon.in/#person' },
  inLanguage: 'en',
}

export default function Home() {
  return (
      <div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profileJsonLd) }} />
        <NewHeroSection />
      </div>
  );
}
