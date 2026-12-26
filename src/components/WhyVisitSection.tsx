import { VISIT_REASONS } from '../data/restaurantData';

export function WhyVisitSection() {
  return (
    <section
      aria-labelledby="why-visit-heading"
      className="border-t border-[#292820]/8 bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9D4F33]">
            The Courtyard Experience
          </p>
          <div className="mt-3 h-[2px] w-12 bg-[#D5AE64]" aria-hidden="true" />
          <h2
            id="why-visit-heading"
            className="mt-4 font-serif text-3xl font-semibold leading-[1.18] text-[#344B35] sm:text-4xl"
          >
            Why Visit Us?
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {VISIT_REASONS.map((reason) => (
            <article
              key={reason.index}
              className="flex flex-col rounded-sm border border-[#292820]/10 bg-[#F6F0E5]/55 p-6"
            >
              <span className="font-serif text-2xl font-semibold tabular-nums text-[#B96343]">
                {reason.index}.
              </span>
              <h3 className="mt-4 font-serif text-xl font-semibold leading-snug text-[#344B35]">
                {reason.title}
              </h3>
              <p className="mt-3 text-sm leading-[1.7] text-[#5A574D]">{reason.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
