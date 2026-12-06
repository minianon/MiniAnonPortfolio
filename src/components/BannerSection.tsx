import Image from 'next/image'

interface BannerSectionProps {
  quote?: string
  bannerImage?: string
  compact?: boolean
}

export default function BannerSection({ 
  quote = "You make your own luck if you stay at it long enough.",
  bannerImage = "/banner.jpg",
  compact = false
}: BannerSectionProps) {
  if (compact) {
    return (
      <div className="w-full mb-2 bg-black h-[140px] sm:h-[190px] flex items-center justify-center">
        <p className="relative z-10 text-white text-base sm:text-xl italic font-[family-name:var(--font-instrument-serif)] whitespace-nowrap">
          {quote}
        </p>
        <Image
          alt="Animated cat"
          src={bannerImage}
          width={1240}
          height={900}
          className="w-[140px] h-[110px] sm:w-[205px] sm:h-[155px] object-contain -ml-5 sm:-ml-8 shrink-0"
          priority
        />
      </div>
    )
  }

  return (
    <div className="w-full mb-2 relative">
      <div className="relative" style={{ height: 'auto' }}>
        <Image 
          alt="Banner" 
          width={1240} 
          height={900} 
          className="rounded-none w-full h-[180px] sm:h-[270px] object-cover" 
          src={bannerImage}
          style={{ color: 'transparent', minHeight: '100px' }}
          priority
        />
        <div className="absolute inset-0 flex items-center justify-start px-8 sm:px-12 md:px-16 max-w-[75%] sm:max-w-[65%]">
          <p className="text-white text-base sm:text-xl italic font-[family-name:var(--font-instrument-serif)] text-left drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)]">{quote}</p>
        </div>
      </div>
    </div>
  )
}
