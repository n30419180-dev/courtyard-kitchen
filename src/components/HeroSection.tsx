import { BRAND_INFO, HERO_MEDIA } from '../data/restaurantData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onContactClick: () => void;
}

export function HeroSection({ onContactClick }: HeroSectionProps) {
  return (
    <section id="home" className="bg-[#F6F0E5] py-7 sm:py-14 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-7 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Copy Column */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9D4F33]">
              {BRAND_INFO.cuisineLabel}
            </p>
            <div className="mt-2.5 h-[2px] w-12 bg-[#D5AE64]" aria-hidden="true" />

            <h1 className="mt-4 font-serif text-[2rem] font-semibold leading-[1.12] tracking-[-0.015em] text-[#344B35] sm:text-[2.85rem] lg:text-[3.35rem]">
              Good Food. Great Company. Memorable Moments.
            </h1>

            <p className="mt-4 max-w-xl text-base leading-[1.65] text-[#292820] sm:mt-5 sm:text-lg sm:leading-[1.7]">
              Discover comforting Indian favourites, freshly prepared flavours and a welcoming space
              made for sharing good moments.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:items-center sm:gap-4">
              <a
                href="#menu"
                className="inline-flex min-h-[46px] items-center justify-center rounded-sm bg-[#344B35] px-7 py-2.5 text-base font-medium text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#273928] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#344B35] sm:min-h-[48px] sm:py-3"
              >
                Explore Our Menu
              </a>
              <button
                type="button"
                onClick={onContactClick}
                className="inline-flex min-h-[46px] items-center justify-center rounded-sm border border-[#344B35] bg-transparent px-7 py-2.5 text-base font-medium text-[#344B35] whitespace-nowrap transition-colors duration-150 hover:bg-[#344B35]/8 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#344B35] sm:min-h-[48px] sm:py-3 cursor-pointer"
              >
                Contact the Restaurant
              </button>
            </div>

            <div className="mt-6 border-t border-[#292820]/12 pt-4 sm:mt-8 sm:pt-5">
              <div className="flex flex-col gap-0.5 text-[13px] text-[#5A574D] sm:flex-row sm:items-center sm:gap-x-2">
                <span className="whitespace-nowrap">{BRAND_INFO.tagline}</span>
                <span aria-hidden="true" className="hidden text-[#9D4F33] sm:inline">
                  ·
                </span>
                <span className="whitespace-nowrap">Portfolio Concept by Digital Growth Studio</span>
              </div>
            </div>
          </div>

          {/* Hero Dining Table Photograph Column */}
          <div className="lg:col-span-6">
            <div className="h-full overflow-hidden rounded-sm border border-[#292820]/10 bg-[#EDE4D3]">
              <ResilientImage
                src={HERO_MEDIA.image}
                alt={HERO_MEDIA.alt}
                fallbackTitle="The Courtyard Table"
                loading="eager"
                className="aspect-[4/3] h-full w-full object-cover lg:aspect-auto"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
