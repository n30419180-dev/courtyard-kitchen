import { useEffect, useState, type MouseEvent } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND_INFO } from '../data/restaurantData';

interface HeaderProps {
  onOrderEnquireClick: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Menu', href: '#menu' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export function Header({ onOrderEnquireClick }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [mobileMenuOpen]);

  const scrollToAnchor = (href: string) => {
    const id = href.replace(/^#/, '');
    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      window.history.replaceState(null, '', '#home');
      return;
    }
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.replaceState(null, '', href);
    }
  };

  const handleDesktopNavClick = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href === '#home') {
      event.preventDefault();
      scrollToAnchor(href);
    }
  };

  const handleMobileNavClick = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    setMobileMenuOpen(false);
    window.requestAnimationFrame(() => {
      scrollToAnchor(href);
    });
  };

  const handleMobileAction = () => {
    setMobileMenuOpen(false);
    window.requestAnimationFrame(() => {
      onOrderEnquireClick();
    });
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#292820]/10 bg-[#F6F0E5]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 md:h-[72px] md:gap-8 lg:px-8">
        {/* Zone 1: Brand wordmark (single clean text element) */}
        <a
          href="#home"
          onClick={(event) => handleDesktopNavClick(event, '#home')}
          className="font-serif text-[15px] font-semibold tracking-[0.06em] text-[#344B35] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#344B35] sm:text-lg"
        >
          {BRAND_INFO.name}
        </a>

        {/* Zone 2: Desktop navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(event) => handleDesktopNavClick(event, link.href)}
              className="relative py-1 text-sm font-medium text-[#292820] whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#344B35] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#344B35] after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[1.5px] after:origin-left after:scale-x-0 after:bg-[#B96343] after:transition-transform after:duration-150 hover:after:scale-x-100"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary CTA on desktop & Hamburger trigger on mobile */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOrderEnquireClick}
            className="hidden min-h-[42px] items-center justify-center rounded-sm bg-[#344B35] px-5 py-2 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#273928] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#344B35] md:inline-flex cursor-pointer"
          >
            Order / Enquire
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-sm text-[#344B35] transition-colors duration-150 hover:bg-[#344B35]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#344B35] md:hidden cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="border-t border-[#292820]/10 bg-[#F6F0E5] px-4 pb-5 pt-3 md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(event) => handleMobileNavClick(event, link.href)}
                className="flex min-h-[44px] items-center border-b border-[#292820]/8 text-base font-medium text-[#292820] transition-colors hover:text-[#344B35]"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-4">
            <button
              type="button"
              onClick={handleMobileAction}
              className="flex min-h-[46px] w-full items-center justify-center rounded-sm bg-[#344B35] px-5 py-2.5 text-base font-medium text-white transition-colors hover:bg-[#273928] cursor-pointer"
            >
              Order / Enquire
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
