import React, { useState } from 'react';
import { Check, RotateCcw, Upload } from 'lucide-react';
import { STUDIO_IMAGE_PRESETS } from '../../data/seedData';
import { AdminCredentials, SiteContent } from '../../types/store';
import { compressImageFileToDataUrl } from '../../utils/storage';
import { ResilientImage } from '../ResilientImage';

interface AdminContentSettingsProps {
  siteContent: SiteContent;
  adminCredentials: AdminCredentials;
  onSaveContent: (content: SiteContent) => void;
  onSaveCredentials: (credentials: AdminCredentials) => void;
  onResetDemoData: () => void;
}

export const AdminContentSettings: React.FC<AdminContentSettingsProps> = ({
  siteContent,
  adminCredentials,
  onSaveContent,
  onSaveCredentials,
  onResetDemoData,
}) => {
  const [content, setContent] = useState<SiteContent>({ ...siteContent });
  const [creds, setCreds] = useState<AdminCredentials>({ ...adminCredentials });
  const [savedNotice, setSavedNotice] = useState('');
  const [credNotice, setCredNotice] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);

  const handleSaveContent = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveContent({
      ...content,
      brandName: content.brandName.trim() || 'YOUR BRAND NAME',
    });
    setSavedNotice('Storefront copy and configuration saved to LocalStorage.');
    setTimeout(() => setSavedNotice(''), 3500);
  };

  const handleHeroImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await compressImageFileToDataUrl(file, 1400);
      setContent((prev) => ({ ...prev, heroImageUrl: dataUrl }));
    } catch {
      // ignore invalid file
    }
  };

  const handleSaveCredentials = (e: React.FormEvent) => {
    e.preventDefault();
    if (!creds.email.trim() || !creds.password.trim()) {
      setCredNotice('Username and password cannot be empty.');
      return;
    }
    onSaveCredentials({
      email: creds.email.trim(),
      password: creds.password,
    });
    setCredNotice('Demo admin username and password updated.');
    setTimeout(() => setCredNotice(''), 3500);
  };

  return (
    <div className="space-y-8 max-w-4xl">
      <div>
        <h2 className="text-xl font-bold text-[#141413]">
          Website Text &amp; Settings
        </h2>
        <p className="text-xs text-[#5C5A55] mt-1">
          Edit your brand name, main headings, photos, admin login, or reset the demo data.
        </p>
      </div>

      {/* Editable Storefront Content */}
      <form
        onSubmit={handleSaveContent}
        className="bg-white border border-neutral-200 p-6 space-y-5 text-xs"
      >
        <div className="flex items-center justify-between border-b border-neutral-200 pb-3">
          <h3 className="text-sm font-bold text-[#141413]">
            Brand Name &amp; Website Copy
          </h3>
          {savedNotice && (
            <span className="inline-flex items-center gap-1 text-[#166534] font-medium">
              <Check className="w-3.5 h-3.5" aria-hidden="true" />
              {savedNotice}
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="cfg-brand" className="block text-[#5C5A55] mb-1">
              Storefront Brand Name
            </label>
            <input
              id="cfg-brand"
              type="text"
              value={content.brandName}
              onChange={(e) => setContent({ ...content, brandName: e.target.value })}
              className="w-full px-3 py-2 border border-neutral-300 text-sm text-[#141413]"
            />
          </div>

          <div>
            <label htmlFor="cfg-threshold" className="block text-[#5C5A55] mb-1">
              Low-Stock Alert Threshold (units per size)
            </label>
            <input
              id="cfg-threshold"
              type="number"
              min={1}
              max={20}
              value={content.lowStockThreshold}
              onChange={(e) =>
                setContent({
                  ...content,
                  lowStockThreshold: Math.max(1, Number(e.target.value)),
                })
              }
              className="w-full px-3 py-2 border border-neutral-300 tabular-nums"
            />
          </div>
        </div>

        <div className="p-4 bg-neutral-50 border border-neutral-200 space-y-3">
          <label className="inline-flex items-center gap-2 font-medium text-[#141413] cursor-pointer">
            <input
              type="checkbox"
              checked={content.announcementEnabled}
              onChange={(e) =>
                setContent({ ...content, announcementEnabled: e.target.checked })
              }
            />
            <span>Show Top Announcement Banner</span>
          </label>
          <input
            type="text"
            aria-label="Announcement banner text"
            value={content.announcementText}
            onChange={(e) => setContent({ ...content, announcementText: e.target.value })}
            className="w-full px-3 py-2 bg-white border border-neutral-300"
          />
        </div>

        {/* Hero Section Copy */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="cfg-hero-eyebrow" className="block text-[#5C5A55] mb-1">
              Hero Eyebrow
            </label>
            <input
              id="cfg-hero-eyebrow"
              type="text"
              value={content.heroEyebrow}
              onChange={(e) => setContent({ ...content, heroEyebrow: e.target.value })}
              className="w-full px-3 py-2 border border-neutral-300"
            />
          </div>
          <div>
            <label htmlFor="cfg-hero-cta" className="block text-[#5C5A55] mb-1">
              Hero Primary Button Label
            </label>
            <input
              id="cfg-hero-cta"
              type="text"
              value={content.heroPrimaryCta}
              onChange={(e) => setContent({ ...content, heroPrimaryCta: e.target.value })}
              className="w-full px-3 py-2 border border-neutral-300"
            />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="cfg-hero-headline" className="block text-[#5C5A55] mb-1">
              Hero Headline
            </label>
            <input
              id="cfg-hero-headline"
              type="text"
              value={content.heroHeadline}
              onChange={(e) => setContent({ ...content, heroHeadline: e.target.value })}
              className="w-full px-3 py-2 border border-neutral-300 text-sm"
            />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="cfg-hero-sub" className="block text-[#5C5A55] mb-1">
              Hero Subheadline
            </label>
            <textarea
              id="cfg-hero-sub"
              rows={2}
              value={content.heroSubheadline}
              onChange={(e) => setContent({ ...content, heroSubheadline: e.target.value })}
              className="w-full px-3 py-2 border border-neutral-300"
            />
          </div>
        </div>

        {/* Hero Image Upload/Selector */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 p-4 bg-neutral-50 border border-neutral-200 items-center">
          <div className="sm:col-span-4 aspect-[16/10] bg-[#EFECE6] overflow-hidden border border-neutral-200">
            <ResilientImage
              src={content.heroImageUrl}
              alt="Hero campaign preview"
              className="w-full h-full object-cover"
              fallbackLabel="Hero Preview"
            />
          </div>
          <div className="sm:col-span-8 space-y-2.5">
            <label className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#141413] text-[#F7F5F2] font-medium cursor-pointer">
              <Upload className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Upload Hero Image</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleHeroImageUpload}
                className="sr-only"
              />
            </label>
            <select
              aria-label="Hero image preset"
              value={
                STUDIO_IMAGE_PRESETS.some((p) => p.url === content.heroImageUrl)
                  ? content.heroImageUrl
                  : ''
              }
              onChange={(e) => {
                if (e.target.value) setContent({ ...content, heroImageUrl: e.target.value });
              }}
              className="w-full px-3 py-2 bg-white border border-neutral-300"
            >
              <option value="">Custom / Uploaded Hero Image</option>
              {STUDIO_IMAGE_PRESETS.map((p) => (
                <option key={p.url} value={p.url}>
                  {p.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Craftsmanship & Contact */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <div className="sm:col-span-2">
            <label htmlFor="cfg-craft-title" className="block text-[#5C5A55] mb-1">
              Suit Quality Heading
            </label>
            <input
              id="cfg-craft-title"
              type="text"
              value={content.craftsmanshipHeadline}
              onChange={(e) =>
                setContent({ ...content, craftsmanshipHeadline: e.target.value })
              }
              className="w-full px-3 py-2 border border-neutral-300"
            />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="cfg-craft-body" className="block text-[#5C5A55] mb-1">
              Suit Quality Description
            </label>
            <textarea
              id="cfg-craft-body"
              rows={3}
              value={content.craftsmanshipBody}
              onChange={(e) =>
                setContent({ ...content, craftsmanshipBody: e.target.value })
              }
              className="w-full px-3 py-2 border border-neutral-300"
            />
          </div>
          <div>
            <label htmlFor="cfg-address" className="block text-[#5C5A55] mb-1">
              Showroom Address
            </label>
            <input
              id="cfg-address"
              type="text"
              value={content.atelierAddress}
              onChange={(e) => setContent({ ...content, atelierAddress: e.target.value })}
              className="w-full px-3 py-2 border border-neutral-300"
            />
          </div>
          <div>
            <label htmlFor="cfg-email" className="block text-[#5C5A55] mb-1">
              Contact Email
            </label>
            <input
              id="cfg-email"
              type="email"
              value={content.conciergeEmail}
              onChange={(e) => setContent({ ...content, conciergeEmail: e.target.value })}
              className="w-full px-3 py-2 border border-neutral-300"
            />
          </div>
        </div>

        <div className="pt-3 border-t border-neutral-200 flex justify-end">
          <button
            type="submit"
            className="px-5 py-2.5 bg-[#141413] text-[#F7F5F2] font-medium hover:bg-[#2B2A27] cursor-pointer"
          >
            Save Storefront Content
          </button>
        </div>
      </form>

      {/* Configurable Demo Admin Credentials */}
      <form
        onSubmit={handleSaveCredentials}
        className="bg-white border border-neutral-200 p-6 space-y-4 text-xs"
      >
        <div className="flex items-center justify-between border-b border-neutral-200 pb-3">
          <div>
            <h3 className="text-sm font-bold text-[#141413]">
              Demo Admin Login Details
            </h3>
            <p className="text-[#5C5A55] mt-0.5">
              Change the demo admin username and password saved in this browser.
            </p>
          </div>
          {credNotice && (
            <span className="text-[#166534] font-medium">{credNotice}</span>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="cred-email" className="block text-[#5C5A55] mb-1">
              Admin Username
            </label>
            <input
              id="cred-email"
              type="text"
              value={creds.email}
              onChange={(e) => setCreds({ ...creds, email: e.target.value })}
              className="w-full px-3 py-2 border border-neutral-300"
            />
          </div>
          <div>
            <label htmlFor="cred-pass" className="block text-[#5C5A55] mb-1">
              Admin Password
            </label>
            <input
              id="cred-pass"
              type="text"
              value={creds.password}
              onChange={(e) => setCreds({ ...creds, password: e.target.value })}
              className="w-full px-3 py-2 border border-neutral-300"
            />
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="px-4 py-2 border border-[#141413] text-[#141413] font-medium hover:bg-[#141413] hover:text-[#F7F5F2] transition-colors cursor-pointer"
          >
            Update Demo Credentials
          </button>
        </div>
      </form>

      {/* Reset Demo Data */}
      <div className="bg-white border border-neutral-200 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
        <div>
          <h3 className="text-sm font-bold text-[#141413]">Reset Demo Data</h3>
          <p className="text-[#5C5A55] mt-1">
            Restores all sample suits, collections, stock numbers, requests, and website text back to the original demo.
          </p>
        </div>

        {confirmReset ? (
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                onResetDemoData();
                setConfirmReset(false);
              }}
              className="px-4 py-2 bg-[#B91C1C] text-white font-medium cursor-pointer"
            >
              Confirm Full Reset
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="px-4 py-2 border border-neutral-300 text-[#141413] cursor-pointer"
            >
              Cancel
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="inline-flex items-center gap-2 px-4 py-2 border border-[#B91C1C]/40 text-[#B91C1C] font-medium hover:bg-[#FEF2F2] cursor-pointer shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset Demo Data</span>
          </button>
        )}
      </div>
    </div>
  );
};
