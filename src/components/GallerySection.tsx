import { useEffect, useState } from 'react';
import { Expand, X } from 'lucide-react';
import {
  GALLERY_ITEMS,
  type GalleryCategory,
  type GalleryItem,
} from '../data/restaurantData';
import { GalleryArtwork } from './GalleryArtwork';

const GALLERY_FILTERS: GalleryCategory[] = ['All', 'Cuisine', 'Atmosphere & Craft'];

export function GallerySection() {
  const [activeFilter, setActiveFilter] = useState<GalleryCategory>('All');
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const visibleItems =
    activeFilter === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeFilter);

  useEffect(() => {
    if (!selectedItem) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedItem(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedItem]);

  return (
    <section
      id="gallery"
      className="border-t border-[#292820]/8 bg-[#F6F0E5] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Heading & Filter Bar */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9D4F33]">
              Food & Atmosphere Gallery
            </p>
            <div className="mt-3 h-[2px] w-12 bg-[#D5AE64]" aria-hidden="true" />
            <h2 className="mt-4 font-serif text-3xl font-semibold leading-[1.18] text-[#344B35] sm:text-4xl">
              A Taste of the Experience
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#5A574D]">
              Editorial plates illustrating our starters, comforting mains, traditional desserts,
              sunlit dining spaces, table arrangements, and whole-spice preparation details.
            </p>
          </div>

          <div
            role="group"
            aria-label="Gallery category filters"
            className="flex flex-wrap items-center gap-2"
          >
            {GALLERY_FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveFilter(filter)}
                  className={`min-h-[40px] rounded-sm px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#344B35] cursor-pointer ${
                    isActive
                      ? 'bg-[#344B35] text-white'
                      : 'border border-[#292820]/15 bg-white text-[#292820] hover:border-[#344B35]/50'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Responsive 3-Column Gallery Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item) => (
            <figure
              key={item.id}
              className="group flex flex-col overflow-hidden rounded-sm border border-[#292820]/10 bg-white"
            >
              <button
                type="button"
                onClick={() => setSelectedItem(item)}
                aria-label={`Inspect gallery plate: ${item.title}`}
                className="relative block aspect-[4/3] w-full overflow-hidden bg-[#EFE6D6] text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#344B35] cursor-pointer"
              >
                <div className="h-full w-full p-2.5 transition-transform duration-300 group-hover:scale-[1.02]">
                  <div className="h-full w-full overflow-hidden border border-[#292820]/10">
                    <GalleryArtwork plateKey={item.plateKey} title={item.title} />
                  </div>
                </div>
                <span className="absolute bottom-4 right-4 inline-flex h-8 w-8 items-center justify-center rounded-sm border border-[#292820]/15 bg-[#FAF6EE]/92 text-[#344B35] opacity-90 transition-opacity duration-150 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100">
                  <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </button>

              <figcaption className="flex flex-1 flex-col p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9D4F33]">
                  {item.subjectLabel}
                </p>
                <h3 className="mt-1.5 font-serif text-xl font-semibold text-[#292820]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5A574D]">{item.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* Accessible Detail Lightbox Modal */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#292820]/70 p-4 backdrop-blur-[2px]"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="w-full max-w-2xl overflow-hidden rounded-sm border border-[#292820]/15 bg-[#F6F0E5]"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#292820]/10 px-5 py-3.5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9D4F33]">
                {selectedItem.subjectLabel}
              </p>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Close gallery preview"
                className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-sm text-[#292820] hover:bg-[#292820]/10 focus-visible:outline-2 focus-visible:outline-[#344B35] cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="aspect-[4/3] w-full bg-[#EFE6D6]">
              <GalleryArtwork plateKey={selectedItem.plateKey} title={selectedItem.title} />
            </div>

            <div className="p-6">
              <h3
                id="gallery-modal-title"
                className="font-serif text-2xl font-semibold text-[#344B35]"
              >
                {selectedItem.title}
              </h3>
              <p className="mt-2 text-base leading-relaxed text-[#292820]">
                {selectedItem.caption}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#5A574D]">
                {selectedItem.detailNote}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
