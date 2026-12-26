import { ABOUT_MEDIA } from '../data/restaurantData';
import { ResilientImage } from './ResilientImage';

export function AboutSection() {
  return (
    <section id="about" className="border-t border-[#292820]/8 bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Interior Photograph */}
          <div className="order-2 lg:order-1 lg:col-span-6">
            <div className="overflow-hidden rounded-sm border border-[#292820]/10 bg-[#F6F0E5]">
              <ResilientImage
                src={ABOUT_MEDIA.image}
                alt={ABOUT_MEDIA.alt}
                fallbackTitle="The Courtyard Dining Room"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <p className="mt-3 text-xs text-[#5A574D]">
              Illustrative dining room concept — warm natural daylight, olive banquettes, and relaxed seating.
            </p>
          </div>

          {/* Editorial Copy */}
          <div className="order-1 lg:order-2 lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9D4F33]">
              About The Courtyard Kitchen
            </p>
            <div className="mt-3 h-[2px] w-12 bg-[#D5AE64]" aria-hidden="true" />

            <h2 className="mt-5 font-serif text-3xl font-semibold leading-[1.18] text-[#344B35] sm:text-4xl">
              More Than a Meal. A Place to Connect.
            </h2>

            <div className="mt-6 space-y-4 text-base leading-[1.75] text-[#292820]">
              <p>
                At The Courtyard Kitchen, we celebrate the joy of good food and shared moments. Our
                menu brings together familiar Indian favourites, comforting flavours and refreshing
                choices in a relaxed, welcoming setting.
              </p>
              <p className="text-[#5A574D]">
                Whether you are stopping by for a mid-week lunch, gathering around a generous table
                with family, or catching up with friends over evening starters and sweets, every
                detail is designed to feel approachable, unhurried, and comfortable.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-6 border-t border-[#292820]/10 pt-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9D4F33]">
                  The Table
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#292820]">
                  North Indian classics, street-inspired starters, warm breads, and traditional sweets.
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9D4F33]">
                  The Atmosphere
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#292820]">
                  Light-filled courtyard warmth tailored for families, couples, and local food lovers.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
