import type { Metadata } from "next"
import NewHeroSection from "@/components/HomeContent"

export const metadata: Metadata = {
  alternates: { canonical: '/' },
}

export default function Home() {
  return (
      <div>
        <NewHeroSection />
      </div>
  );
}
