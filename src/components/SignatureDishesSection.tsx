import { SIGNATURE_DISHES, type SignatureDish } from '../data/restaurantData';
import { formatInrPrice } from '../utils/enquiryValidation';
import { ResilientImage } from './ResilientImage';

interface SignatureDishesSectionProps {
  onEnquireDish: (dish: SignatureDish) => void;
}

export function SignatureDishesSection({ onEnquireDish }: SignatureDishesSectionProps) {
  return (
    <section
      aria-labelledby="signature-dishes-heading"
      className="border-t border-[#292820]/8 bg-[#F6F0E5] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9D4F33]">
              Signature Dishes
            </p>
            <div className="mt-3 h-[2px] w-12 bg-[#D5AE64]" aria-hidden="true" />
            <h2
              id="signature-dishes-heading"
              className="mt-4 font-serif text-3xl font-semibold leading-[1.18] text-[#344B35] sm:text-4xl"
            >
              Something Delicious Awaits
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#5A574D]">
            A glimpse of our comforting favourites. Sample dishes and INR prices shown below are
            illustrative demonstration content only.
          </p>
        </div>

        {/* 4-Card Uniform Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SIGNATURE_DISHES.map((dish) => (
            <article
              key={dish.id}
              className="group flex flex-col overflow-hidden rounded-sm border border-[#292820]/10 bg-white transition-transform duration-150 hover:-translate-y-0.5"
            >
              <div className="overflow-hidden bg-[#EDE4D3]">
                <ResilientImage
                  src={dish.image}
                  alt={dish.imageAlt}
                  fallbackTitle={dish.name}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center justify-between gap-2 text-xs text-[#5A574D]">
                  <span>{dish.category}</span>
                  <span className="inline-flex items-center gap-1.5 font-medium text-[#344B35]">
                    <span
                      aria-hidden="true"
                      className="inline-flex h-3.5 w-3.5 items-center justify-center border border-[#344B35]"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#344B35]" />
                    </span>
                    Veg
                  </span>
                </div>

                <h3 className="mt-2 font-serif text-xl font-semibold text-[#292820]">
                  {dish.name}
                </h3>

                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#5A574D]">
                  {dish.description}
                </p>

                <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#292820]/10 pt-4">
                  <div>
                    <span className="block text-xs uppercase tracking-[0.1em] text-[#5A574D]">
                      Sample Price
                    </span>
                    <span className="text-lg font-semibold tabular-nums text-[#344B35]">
                      {formatInrPrice(dish.priceInr)}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onEnquireDish(dish)}
                    aria-label={`Enquire about ${dish.name}`}
                    className="inline-flex min-h-[40px] items-center justify-center rounded-sm border border-[#344B35] bg-transparent px-4 py-2 text-sm font-medium text-[#344B35] whitespace-nowrap transition-colors duration-150 hover:bg-[#344B35] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#344B35] cursor-pointer"
                  >
                    Enquire
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
