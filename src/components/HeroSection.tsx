import React from 'react';
import { ArrowRight } from 'lucide-react';
import { SiteContent } from '../types/store';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  siteContent: SiteContent;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ siteContent }) => {
  return (
    <section
      id="top"
      className="border-b border-[#141413]/10 bg-[#F7F5F2]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-5 flex flex-col justify-between py-2 lg:py-4">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8A6238] mb-4">
                {siteContent.heroEyebrow}
              </p>
              <h1 className="font-editorial text-[clamp(2.25rem,3.9vw,3.35rem)] leading-[1.12] tracking-[-0.02em] font-bold text-[#141413] text-balance mb-6">
                {siteContent.heroHeadline}
              </h1>
              <p className="text-[15px] sm:text-base leading-relaxed text-[#5C5A55] max-w-md mb-8">
                {siteContent.heroSubheadline}
              </p>

              <div className="flex flex-wrap items-center gap-6">
                <a
                  href="#catalog"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#141413] text-[#F7F5F2] text-sm font-medium tracking-wide hover:bg-[#2B2A27] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141413]"
                >
                  <span>{siteContent.heroPrimaryCta}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href="#concierge"
                  className="text-sm font-medium text-[#141413] border-b border-[#141413]/40 hover:border-[#141413] pb-1 transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  {siteContent.heroSecondaryCta}
                </a>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-[#141413]/10 grid grid-cols-3 gap-4 text-xs">
              <div>
                <p className="text-[#5C5A55] mb-1">Stitching</p>
                <p className="font-medium text-[#141413]">Full-Canvas Fit</p>
              </div>
              <div>
                <p className="text-[#5C5A55] mb-1">Fabric</p>
                <p className="font-medium text-[#141413]">Pure Italian Wool</p>
              </div>
              <div>
                <p className="text-[#5C5A55] mb-1">Alterations</p>
                <p className="font-medium text-[#141413]">Free Tailoring</p>
              </div>
            </div>
          </div>

          {/* Campaign Media Column */}
          <div className="lg:col-span-7 min-w-0">
            <div className="relative w-full aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[500px] bg-[#E8E3DB] overflow-hidden">
              <ResilientImage
                src={siteContent.heroImageUrl}
                alt={`${siteContent.brandName} tailored architectural menswear campaign`}
                className="w-full h-full object-cover object-center"
                fallbackLabel={siteContent.brandName}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
