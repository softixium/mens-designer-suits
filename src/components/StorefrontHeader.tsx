import React, { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';

interface StorefrontHeaderProps {
  brandName: string;
  announcementEnabled: boolean;
  announcementText: string;
  cartCount: number;
  onOpenCart: () => void;
}

export const StorefrontHeader: React.FC<StorefrontHeaderProps> = ({
  brandName,
  announcementEnabled,
  announcementText,
  cartCount,
  onOpenCart,
}) => {
  const [bannerDismissed, setBannerDismissed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Collections', href: '#collections' },
    { label: 'Suits', href: '#catalog' },
    { label: 'Quality', href: '#craftsmanship' },
    { label: 'Book Fitting', href: '#concierge' },
  ];

  return (
    <>
      {announcementEnabled && announcementText.trim() && !bannerDismissed && (
        <div className="bg-[#141413] text-[#F7F5F2] text-xs px-4 py-2 flex items-center justify-center relative border-b border-white/10">
          <p className="text-center pr-8 truncate max-w-4xl tracking-wide">
            {announcementText}
          </p>
          <button
            type="button"
            onClick={() => setBannerDismissed(true)}
            aria-label="Dismiss announcement"
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 text-[#F7F5F2]/70 hover:text-[#F7F5F2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      )}

      <header className="sticky top-0 z-30 bg-[#F7F5F2]/95 backdrop-blur-sm border-b border-[#141413]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-16 flex items-center justify-between gap-3 md:gap-8">
          {/* Zone 1: Single-element Brand Wordmark */}
          <a
            href="#top"
            className="font-editorial text-lg sm:text-2xl font-semibold tracking-[0.05em] sm:tracking-[0.06em] text-[#141413] whitespace-nowrap truncate max-w-[190px] sm:max-w-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#141413]"
          >
            {brandName || 'YOUR BRAND NAME'}
          </a>

          {/* Zone 2: 4 concise single-line navigation links */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-[#5C5A55] hover:text-[#141413] transition-colors duration-150 whitespace-nowrap shrink-0 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#141413]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Open shopping bag, ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`}
              className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 bg-[#141413] text-[#F7F5F2] text-xs font-medium tracking-wide hover:bg-[#2B2A27] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141413]"
            >
              <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="tabular-nums">Bag ({cartCount})</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden p-2 text-[#141413] border border-[#141413]/15 hover:bg-[#EFECE6] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="md:hidden border-t border-[#141413]/10 bg-[#F7F5F2] px-4 py-4 flex flex-col gap-3"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 text-sm font-medium text-[#141413] border-b border-[#141413]/8 last:border-none"
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </header>
    </>
  );
};
