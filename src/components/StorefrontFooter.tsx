import React from 'react';
import { Lock } from 'lucide-react';
import { SiteContent } from '../types/store';

interface StorefrontFooterProps {
  siteContent: SiteContent;
  onOpenAdmin: () => void;
}

export const StorefrontFooter: React.FC<StorefrontFooterProps> = ({
  siteContent,
  onOpenAdmin,
}) => {
  return (
    <footer className="bg-[#141413] text-[#F7F5F2] py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          <div className="md:col-span-5">
            <p className="font-editorial text-2xl font-bold tracking-[0.04em] mb-3">
              {siteContent.brandName || 'YOUR BRAND NAME'}
            </p>
            <p className="text-sm text-[#F7F5F2]/70 max-w-sm leading-relaxed">
              Ready-to-wear designer suits crafted from fine wool and tailored for comfort. Online store demo developed by Softixium.
            </p>
          </div>

          <div className="md:col-span-4 space-y-2 text-xs text-[#F7F5F2]/75">
            <p className="text-[#F7F5F2] font-medium uppercase tracking-wider mb-3">
              Flagship Showroom
            </p>
            <p>{siteContent.atelierAddress}</p>
            <p>{siteContent.atelierHours}</p>
            <p className="pt-1">{siteContent.conciergeEmail}</p>
            <p className="tabular-nums">{siteContent.conciergePhone}</p>
          </div>

          <div className="md:col-span-3 flex flex-col items-start md:items-end justify-between">
            <div className="flex flex-col md:items-end gap-2 text-xs text-[#F7F5F2]/75">
              <p className="text-[#F7F5F2] font-medium uppercase tracking-wider mb-1">
                Quick Links
              </p>
              <a href="#collections" className="hover:text-[#F7F5F2] transition-colors">
                Collections
              </a>
              <a href="#catalog" className="hover:text-[#F7F5F2] transition-colors">
                Suits
              </a>
              <a href="#craftsmanship" className="hover:text-[#F7F5F2] transition-colors">
                Suit Quality
              </a>
              <a href="#concierge" className="hover:text-[#F7F5F2] transition-colors">
                Book Fitting
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#F7F5F2]/60">
          <p>
            © {new Date().getFullYear()} {siteContent.brandName || 'YOUR BRAND NAME'} · Softixium E-Commerce Sales Demo
          </p>

          <button
            type="button"
            onClick={onOpenAdmin}
            className="inline-flex items-center gap-1.5 text-xs text-[#F7F5F2]/80 hover:text-[#F7F5F2] underline underline-offset-4 cursor-pointer"
          >
            <Lock className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Admin Portal</span>
          </button>
        </div>
      </div>
    </footer>
  );
};
