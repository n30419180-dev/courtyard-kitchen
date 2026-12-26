import { useState } from 'react';
import { Clock, MapPin, Navigation, Phone } from 'lucide-react';
import { BRAND_INFO, OPENING_HOURS } from '../data/restaurantData';

export function LocationSection() {
  const [showDirectionsNotice, setShowDirectionsNotice] = useState(false);

  return (
    <section
      aria-labelledby="location-heading"
      className="border-t border-[#292820]/8 bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Address, Hours Table & Phone Placeholder */}
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9D4F33]">
              Location & Hours · Demonstration Content
            </p>
            <div className="mt-3 h-[2px] w-12 bg-[#D5AE64]" aria-hidden="true" />
            <h2
              id="location-heading"
              className="mt-4 font-serif text-3xl font-semibold leading-[1.18] text-[#344B35] sm:text-4xl"
            >
              Find Us at The Courtyard
            </h2>

            <div className="mt-6 space-y-4">
              <div className="flex items-start gap-3">
                <MapPin aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-[#9D4F33]" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#5A574D]">
                    Illustrative Address Placeholder
                  </p>
                  <p className="mt-1 text-base text-[#292820]">{BRAND_INFO.illustrativeAddress}</p>
                  <p className="mt-0.5 text-sm text-[#5A574D]">{BRAND_INFO.illustrativeLandmark}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-[#9D4F33]" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#5A574D]">
                    Illustrative Phone Placeholder
                  </p>
                  <p className="mt-1 text-base tabular-nums text-[#292820]">
                    {BRAND_INFO.illustrativePhone}
                  </p>
                  <p className="mt-0.5 text-xs text-[#5A574D]">
                    Clickable calling activates once a verified restaurant telephone number is configured.
                  </p>
                </div>
              </div>
            </div>

            {/* Opening Hours Table */}
            <div className="mt-8">
              <div className="flex items-center gap-2">
                <Clock aria-hidden="true" className="h-4 w-4 text-[#9D4F33]" />
                <h3 className="font-serif text-xl font-semibold text-[#344B35]">
                  Illustrative Opening Hours
                </h3>
              </div>

              <div className="mt-3 overflow-x-auto rounded-sm border border-[#292820]/12">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#292820]/10 bg-[#F6F0E5]">
                      <th scope="col" className="px-4 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#344B35]">
                        Days
                      </th>
                      <th scope="col" className="px-4 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#344B35]">
                        Lunch
                      </th>
                      <th scope="col" className="px-4 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#344B35]">
                        Dinner
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#292820]/8 bg-white">
                    {OPENING_HOURS.map((row) => (
                      <tr key={row.days}>
                        <td className="px-4 py-3 font-medium text-[#292820]">{row.days}</td>
                        <td className="px-4 py-3 tabular-nums text-[#5A574D]">{row.lunch}</td>
                        <td className="px-4 py-3 tabular-nums text-[#5A574D]">{row.dinner}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mt-6">
              <button
                type="button"
                onClick={() => setShowDirectionsNotice((prev) => !prev)}
                aria-expanded={showDirectionsNotice}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-sm border border-[#344B35] bg-transparent px-5 py-2.5 text-sm font-medium text-[#344B35] transition-colors hover:bg-[#344B35] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#344B35] cursor-pointer"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                Get Directions
              </button>

              {showDirectionsNotice && (
                <p
                  role="status"
                  className="mt-3 rounded-sm border border-[#292820]/12 bg-[#F6F0E5] p-3.5 text-xs leading-relaxed text-[#292820]"
                >
                  <strong className="font-semibold text-[#344B35]">Demonstration Notice:</strong>{' '}
                  Directions are disabled because this portfolio concept uses an illustrative
                  address placeholder. Add your live restaurant coordinates or Google Maps place
                  link before launch.
                </p>
              )}
            </div>
          </div>

          {/* Right Column: Honest Map Placeholder */}
          <div className="lg:col-span-6">
            <div className="flex h-full flex-col justify-between overflow-hidden rounded-sm border border-[#292820]/12 bg-[#F6F0E5]">
              {/* Stylised architectural locality diagram — clearly marked as placeholder */}
              <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#292820]/10 bg-[#EFE6D6] lg:flex-1">
                <svg
                  viewBox="0 0 600 420"
                  role="img"
                  aria-label="Illustrative map placeholder diagram for The Courtyard Kitchen"
                  className="h-full w-full"
                >
                  <rect width="600" height="420" fill="#EFE6D6" />
                  {/* Subtle neighbourhood blocks */}
                  <rect x="36" y="34" width="160" height="118" rx="4" fill="#E5D9C3" />
                  <rect x="232" y="34" width="174" height="118" rx="4" fill="#DCE2D5" />
                  <rect x="440" y="34" width="124" height="118" rx="4" fill="#E5D9C3" />
                  <rect x="36" y="186" width="160" height="196" rx="4" fill="#E5D9C3" />
                  <rect x="232" y="186" width="174" height="92" rx="4" fill="#FAF6EE" stroke="#344B35" strokeWidth="1.5" strokeDasharray="4 4" />
                  <rect x="440" y="186" width="124" height="196" rx="4" fill="#E5D9C3" />
                  <rect x="232" y="310" width="174" height="72" rx="4" fill="#E5D9C3" />

                  {/* Avenue lines */}
                  <line x1="0" y1="169" x2="600" y2="169" stroke="#FAF6EE" strokeWidth="18" />
                  <line x1="214" y1="0" x2="214" y2="420" stroke="#FAF6EE" strokeWidth="18" />
                  <line x1="423" y1="0" x2="423" y2="420" stroke="#FAF6EE" strokeWidth="14" />
                  <line x1="214" y1="294" x2="423" y2="294" stroke="#FAF6EE" strokeWidth="14" />

                  {/* Park greenery accents */}
                  <circle cx="272" cy="86" r="18" fill="#344B35" opacity="0.22" />
                  <circle cx="318" cy="102" r="22" fill="#344B35" opacity="0.18" />
                  <circle cx="364" cy="78" r="14" fill="#344B35" opacity="0.22" />

                  {/* Location Marker Pin */}
                  <g transform="translate(319, 232)">
                    <circle r="24" fill="#344B35" opacity="0.14" />
                    <path
                      d="M0 -24 C-11 -24 -19 -15 -19 -5 C-19 8 0 24 0 24 C0 24 19 8 19 -5 C19 -15 11 -24 0 -24Z"
                      fill="#B96343"
                    />
                    <circle cy="-6" r="6" fill="#FAF6EE" />
                  </g>

                  {/* Street & landmark labels */}
                  <text x="319" y="142" textAnchor="middle" fill="#344B35" fontSize="11" fontFamily="DM Sans, sans-serif" letterSpacing="1.2">
                    SAMPLE BOTANICAL PARK
                  </text>
                  <text x="319" y="271" textAnchor="middle" fill="#292820" fontSize="12" fontWeight="600" fontFamily="Playfair Display, Georgia, serif">
                    The Courtyard Kitchen
                  </text>
                </svg>
              </div>

              <div className="p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9D4F33]">
                  Map Placeholder — Not Connected to Google Maps
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#5A574D]">
                  An interactive map embed is intentionally omitted until a real restaurant address
                  and Google Maps configuration are supplied.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
