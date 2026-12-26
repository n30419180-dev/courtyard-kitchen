import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  type MenuCategory,
  type MenuFilterCategory,
} from '../data/restaurantData';
import {
  filterMenuItems,
  formatInrPrice,
  getCategoryCounts,
} from '../utils/enquiryValidation';

const FILTER_OPTIONS: MenuFilterCategory[] = ['All', ...MENU_CATEGORIES];

export function MenuSection() {
  const [selectedCategory, setSelectedCategory] = useState<MenuFilterCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categoryCounts = useMemo(() => getCategoryCounts(MENU_ITEMS), []);

  const filteredItems = useMemo(
    () => filterMenuItems(MENU_ITEMS, selectedCategory, searchQuery),
    [selectedCategory, searchQuery]
  );

  const groupedItems = useMemo(() => {
    const categoriesToRender: MenuCategory[] =
      selectedCategory === 'All' ? MENU_CATEGORIES : [selectedCategory];

    return categoriesToRender
      .map((category) => ({
        category,
        items: filteredItems.filter((item) => item.category === category),
      }))
      .filter((group) => group.items.length > 0);
  }, [filteredItems, selectedCategory]);

  return (
    <section id="menu" className="border-t border-[#292820]/8 bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Heading Row */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9D4F33]">
              Complete Menu
            </p>
            <div className="mt-3 h-[2px] w-12 bg-[#D5AE64]" aria-hidden="true" />
            <h2 className="mt-4 font-serif text-3xl font-semibold leading-[1.18] text-[#344B35] sm:text-4xl">
              Our Menu
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#5A574D]">
              Browse our starters, comforting curries, breads, refreshing beverages, and traditional
              Indian desserts—all readable directly on screen without downloads.
            </p>
          </div>

          {/* Search Dish Input */}
          <div className="w-full lg:w-72">
            <label htmlFor="menu-search-input" className="sr-only">
              Search dishes in the menu
            </label>
            <div className="relative">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5A574D]"
              />
              <input
                id="menu-search-input"
                type="text"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search dishes..."
                className="min-h-[44px] w-full rounded-sm border border-[#292820]/20 bg-[#F6F0E5]/55 py-2.5 pl-10 pr-10 text-base text-[#292820] placeholder:text-[#5A574D]/80 focus:border-[#344B35] focus:bg-white focus:outline-none sm:text-sm"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear menu search"
                  className="absolute right-2 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-sm text-[#5A574D] hover:bg-[#292820]/8 hover:text-[#292820] cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Interactive Category Filter Controls */}
        <div
          role="group"
          aria-label="Menu category filters"
          className="mt-8 flex flex-wrap items-center gap-2 border-b border-[#292820]/10 pb-5"
        >
          {FILTER_OPTIONS.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`inline-flex min-h-[42px] items-center gap-2 rounded-sm px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#344B35] cursor-pointer ${
                  isActive
                    ? 'bg-[#344B35] text-white'
                    : 'border border-[#292820]/15 bg-[#F6F0E5]/65 text-[#292820] hover:border-[#344B35]/50 hover:bg-[#F6F0E5]'
                }`}
              >
                <span>{category}</span>
                <span
                  className={`text-xs tabular-nums ${
                    isActive ? 'text-[#F6F0E5]/85' : 'text-[#5A574D]'
                  }`}
                >
                  ({categoryCounts[category]})
                </span>
              </button>
            );
          })}
        </div>

        {/* Menu Items Display */}
        <div className="mt-10" data-testid="menu-list-container">
          {groupedItems.length === 0 ? (
            <div className="rounded-sm border border-[#292820]/12 bg-[#F6F0E5]/60 px-6 py-12 text-center">
              <p className="font-serif text-xl font-semibold text-[#344B35]">
                No dishes match &ldquo;{searchQuery}&rdquo;
              </p>
              <p className="mt-2 text-sm text-[#5A574D]">
                Try clearing your search or switching back to all menu categories.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                }}
                className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-sm bg-[#344B35] px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-[#273928] cursor-pointer"
              >
                Reset Menu Filters
              </button>
            </div>
          ) : (
            <div className="space-y-12">
              {groupedItems.map((group) => (
                <div key={group.category}>
                  <div className="flex items-baseline justify-between border-b border-[#344B35]/20 pb-3">
                    <h3 className="font-serif text-2xl font-semibold text-[#344B35]">
                      {group.category}
                    </h3>
                    <span className="text-xs font-medium uppercase tracking-[0.14em] tabular-nums text-[#5A574D]">
                      {group.items.length} items
                    </span>
                  </div>

                  <div className="mt-6 grid grid-cols-1 gap-x-12 gap-y-6 md:grid-cols-2">
                    {group.items.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-start justify-between gap-4 border-b border-[#292820]/10 pb-5"
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                            <h4 className="font-sans text-base font-semibold text-[#292820]">
                              {item.name}
                            </h4>
                            {item.isVegetarian && (
                              <span
                                title="Vegetarian"
                                className="inline-flex items-center gap-1 text-xs font-medium text-[#344B35]"
                              >
                                <span
                                  aria-hidden="true"
                                  className="inline-flex h-3.5 w-3.5 items-center justify-center border border-[#344B35]"
                                >
                                  <span className="h-1.5 w-1.5 rounded-full bg-[#344B35]" />
                                </span>
                                Veg
                              </span>
                            )}
                            {item.note && (
                              <span className="text-xs font-medium text-[#9D4F33]">
                                · {item.note}
                              </span>
                            )}
                          </div>
                          <p className="mt-1.5 text-sm leading-relaxed text-[#5A574D]">
                            {item.description}
                          </p>
                        </div>

                        <div className="shrink-0 text-right">
                          <span className="text-base font-semibold tabular-nums text-[#344B35]">
                            {formatInrPrice(item.priceInr)}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Illustrative Menu Disclaimer */}
        <div className="mt-10 rounded-sm border border-[#292820]/12 bg-[#F6F0E5] p-5">
          <p className="text-sm leading-relaxed text-[#292820]">
            <strong className="font-semibold text-[#344B35]">Illustrative Menu Notice:</strong> All
            menu items, descriptions, and INR prices displayed above are fictional demonstration
            examples created for this portfolio concept by Digital Growth Studio. Replace with live
            menu offerings, allergen disclosures, and pricing before publishing for a real
            restaurant.
          </p>
        </div>
      </div>
    </section>
  );
}
