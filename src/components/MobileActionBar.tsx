import { useState } from 'react';
import { BookOpen, Calendar, Phone, X } from 'lucide-react';
import { BRAND_INFO } from '../data/restaurantData';

interface MobileActionBarProps {
  onEnquireClick: () => void;
}

export function MobileActionBar({ onEnquireClick }: MobileActionBarProps) {
  const [showCallNotice, setShowCallNotice] = useState(false);

  return (
    <div className="md:hidden">
      {showCallNotice && (
        <div
          role="status"
          className="fixed inset-x-3 bottom-[60px] z-40 rounded-sm border border-[#292820]/15 bg-[#F6F0E5] p-4 shadow-md"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9D4F33]">
                Demo Contact Number
              </p>
              <p className="mt-1 text-sm font-medium tabular-nums text-[#292820]">
                {BRAND_INFO.illustrativePhone}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#5A574D]">
                Direct calling is paused for this demonstration. Supply a genuine restaurant phone
                number to enable one-tap calls.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowCallNotice(false)}
              aria-label="Dismiss call placeholder notice"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm text-[#292820] hover:bg-[#292820]/10 cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      <nav
        aria-label="Quick mobile actions"
        className="fixed inset-x-0 bottom-0 z-40 grid h-[52px] grid-cols-3 border-t border-[#292820]/12 bg-[#F6F0E5]/98 backdrop-blur-sm"
      >
        <a
          href="#menu"
          onClick={() => setShowCallNotice(false)}
          className="flex items-center justify-center gap-1.5 text-sm font-medium text-[#292820] transition-colors active:bg-[#292820]/8"
        >
          <BookOpen className="h-4 w-4 text-[#344B35]" aria-hidden="true" />
          <span>Menu</span>
        </a>

        <button
          type="button"
          onClick={() => setShowCallNotice((prev) => !prev)}
          aria-expanded={showCallNotice}
          className="flex items-center justify-center gap-1.5 border-x border-[#292820]/10 text-sm font-medium text-[#292820] transition-colors active:bg-[#292820]/8 cursor-pointer"
        >
          <Phone className="h-4 w-4 text-[#B96343]" aria-hidden="true" />
          <span>Call</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setShowCallNotice(false);
            onEnquireClick();
          }}
          className="flex items-center justify-center gap-1.5 bg-[#344B35] text-sm font-medium text-white transition-colors active:bg-[#273928] cursor-pointer"
        >
          <Calendar className="h-4 w-4" aria-hidden="true" />
          <span>Enquire</span>
        </button>
      </nav>
    </div>
  );
}
