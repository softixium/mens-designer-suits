import React, { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { Inquiry, Product, SiteContent } from '../types/store';

interface CraftsmanshipConciergeProps {
  siteContent: SiteContent;
  products: Product[];
  preselectedProductName?: string;
  onSubmitInquiry: (
    inquiry: Omit<Inquiry, 'id' | 'status' | 'adminNotes' | 'createdAt'>
  ) => void;
}

export const CraftsmanshipConcierge: React.FC<CraftsmanshipConciergeProps> = ({
  siteContent,
  products,
  preselectedProductName,
  onSubmitInquiry,
}) => {
  const [customerName, setCustomerName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceType, setServiceType] = useState<Inquiry['serviceType']>('Private Fitting');
  const [preferredDate, setPreferredDate] = useState('');
  const [productInterest, setProductInterest] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedProductName) {
      setProductInterest(preselectedProductName);
      setServiceType('Product Inquiry');
      setSubmitted(false);
    }
  }, [preselectedProductName]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!customerName.trim() || !email.trim() || !message.trim()) {
      setError('Please provide your name, email address, and inquiry notes.');
      return;
    }

    onSubmitInquiry({
      customerName: customerName.trim(),
      email: email.trim(),
      phone: phone.trim() || 'Not provided',
      serviceType,
      preferredDate: preferredDate || 'Flexible',
      productInterest: productInterest || undefined,
      message: message.trim(),
    });

    setSubmitted(true);
    setCustomerName('');
    setEmail('');
    setPhone('');
    setPreferredDate('');
    setProductInterest('');
    setMessage('');
  };

  return (
    <section
      id="craftsmanship"
      className="py-16 lg:py-24 bg-[#EFECE6] border-b border-[#141413]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left: Craftsmanship Narrative + Bespoke Construction Vector */}
        <div className="lg:col-span-6">
          <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8A6238] mb-3">
            {siteContent.craftsmanshipEyebrow}
          </p>
          <h2 className="font-editorial text-3xl sm:text-4xl font-medium text-[#141413] text-balance leading-tight mb-5">
            {siteContent.craftsmanshipHeadline}
          </h2>
          <p className="text-[15px] leading-relaxed text-[#5C5A55] mb-8">
            {siteContent.craftsmanshipBody}
          </p>

          {/* Suit Quality Specification Graphic */}
          <div className="bg-[#F7F5F2] border border-[#141413]/12 p-6 mb-8">
            <div className="flex items-center justify-between text-xs text-[#5C5A55] pb-4 mb-5 border-b border-[#141413]/10">
              <span>How Every Suit Is Built</span>
              <span className="font-mono">Quality Standard</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
              <div className="sm:col-span-5 flex justify-center">
                <svg
                  viewBox="0 0 180 210"
                  className="w-40 h-44 text-[#141413]"
                  fill="none"
                  aria-hidden="true"
                >
                  {/* Jacket silhouette */}
                  <path
                    d="M52 24 L90 46 L128 24 L156 44 L144 188 L104 192 L90 156 L76 192 L36 188 L24 44 Z"
                    stroke="currentColor"
                    strokeWidth="1.25"
                  />
                  {/* Peak lapel lines */}
                  <path
                    d="M66 32 L90 98 L114 32"
                    stroke="#8A6238"
                    strokeWidth="1.25"
                  />
                  {/* Center seam & button stance */}
                  <line
                    x1="90"
                    y1="98"
                    x2="90"
                    y2="156"
                    stroke="currentColor"
                    strokeWidth="1"
                    strokeDasharray="3 3"
                  />
                  <circle cx="90" cy="112" r="2.2" fill="currentColor" />
                  <circle cx="90" cy="134" r="2.2" fill="currentColor" />
                  {/* Chest canvas contour */}
                  <path
                    d="M42 54 C54 78, 72 86, 86 90"
                    stroke="#8A6238"
                    strokeWidth="1"
                    strokeDasharray="2 2"
                  />
                  <path
                    d="M138 54 C126 78, 108 86, 94 90"
                    stroke="#8A6238"
                    strokeWidth="1"
                    strokeDasharray="2 2"
                  />
                </svg>
              </div>
              <dl className="sm:col-span-7 space-y-3 text-xs">
                <div className="flex justify-between gap-4 pb-2 border-b border-[#141413]/8">
                  <dt className="text-[#5C5A55]">Chest Support</dt>
                  <dd className="font-medium text-[#141413]">Soft Inner Canvas</dd>
                </div>
                <div className="flex justify-between gap-4 pb-2 border-b border-[#141413]/8">
                  <dt className="text-[#5C5A55]">Shoulders</dt>
                  <dd className="font-medium text-[#141413]">Natural Comfortable Fit</dd>
                </div>
                <div className="flex justify-between gap-4 pb-2 border-b border-[#141413]/8">
                  <dt className="text-[#5C5A55]">Sleeve Buttons</dt>
                  <dd className="font-medium text-[#141413]">Working Horn Buttons</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#5C5A55]">Inner Lining</dt>
                  <dd className="font-medium text-[#141413]">Cool Breathable Fabric</dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs">
            <div>
              <p className="text-[#5C5A55] mb-1">Showroom Address</p>
              <p className="font-medium text-[#141413]">{siteContent.atelierAddress}</p>
              <p className="text-[#5C5A55] mt-1">{siteContent.atelierHours}</p>
            </div>
            <div>
              <p className="text-[#5C5A55] mb-1">Customer Support</p>
              <p className="font-medium text-[#141413]">{siteContent.conciergeEmail}</p>
              <p className="text-[#5C5A55] mt-1 tabular-nums">{siteContent.conciergePhone}</p>
            </div>
          </div>
        </div>

        {/* Right: Private Fitting & Inquiry Form */}
        <div id="concierge" className="lg:col-span-6 bg-[#F7F5F2] border border-[#141413]/12 p-6 sm:p-8 lg:p-10">
          <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8A6238] mb-2">
            Customer Service
          </p>
          <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-[#141413] mb-2">
            Book a Fitting or Ask a Question
          </h3>
          <p className="text-sm text-[#5C5A55] mb-6">
            Send your fitting request or suit question below. Our store team can view and reply to it in the Admin Portal.
          </p>

          {submitted ? (
            <div className="py-10 px-6 bg-white border border-[#141413]/10 text-center">
              <CheckCircle2 className="w-8 h-8 text-[#166534] mx-auto mb-3" aria-hidden="true" />
              <h4 className="font-editorial text-2xl font-bold text-[#141413] mb-2">
                Request Sent
              </h4>
              <p className="text-sm text-[#5C5A55] mb-6 max-w-sm mx-auto">
                Thank you. Your request has been saved and is now visible to the store team inside the Admin Portal.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="px-5 py-2.5 bg-[#141413] text-[#F7F5F2] text-xs font-medium hover:bg-[#2B2A27] cursor-pointer"
              >
                Send Another Request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <p role="alert" className="text-xs text-[#B91C1C] bg-[#FEE2E2] px-3 py-2">
                  {error}
                </p>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="inq-name" className="block text-xs text-[#5C5A55] mb-1">
                    Full Name *
                  </label>
                  <input
                    id="inq-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Usman Tariq"
                    className="w-full px-3.5 py-2.5 bg-white border border-[#141413]/15 text-sm text-[#141413] focus:outline-none focus:border-[#141413]"
                  />
                </div>
                <div>
                  <label htmlFor="inq-email" className="block text-xs text-[#5C5A55] mb-1">
                    Email Address *
                  </label>
                  <input
                    id="inq-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full px-3.5 py-2.5 bg-white border border-[#141413]/15 text-sm text-[#141413] focus:outline-none focus:border-[#141413]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="inq-phone" className="block text-xs text-[#5C5A55] mb-1">
                    Phone / WhatsApp
                  </label>
                  <input
                    id="inq-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+92 300 555 0184"
                    className="w-full px-3.5 py-2.5 bg-white border border-[#141413]/15 text-sm text-[#141413] focus:outline-none focus:border-[#141413]"
                  />
                </div>
                <div>
                  <label htmlFor="inq-service" className="block text-xs text-[#5C5A55] mb-1">
                    Service Type
                  </label>
                  <select
                    id="inq-service"
                    value={serviceType}
                    onChange={(e) =>
                      setServiceType(e.target.value as Inquiry['serviceType'])
                    }
                    className="w-full px-3.5 py-2.5 bg-white border border-[#141413]/15 text-sm text-[#141413] focus:outline-none focus:border-[#141413]"
                  >
                    <option value="Private Fitting">Showroom Fitting</option>
                    <option value="Made-to-Measure">Custom Size / Stitching</option>
                    <option value="Wardrobe Consultation">Wedding / Event Styling</option>
                    <option value="Product Inquiry">Suit Question</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="inq-date" className="block text-xs text-[#5C5A55] mb-1">
                    Preferred Date
                  </label>
                  <input
                    id="inq-date"
                    type="date"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-white border border-[#141413]/15 text-sm text-[#141413] focus:outline-none focus:border-[#141413]"
                  />
                </div>
                <div>
                  <label htmlFor="inq-product" className="block text-xs text-[#5C5A55] mb-1">
                    Which Suit Are You Interested In?
                  </label>
                  <select
                    id="inq-product"
                    value={productInterest}
                    onChange={(e) => setProductInterest(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-white border border-[#141413]/15 text-sm text-[#141413] focus:outline-none focus:border-[#141413]"
                  >
                    <option value="">General Advice / Any Suit</option>
                    {products
                      .filter((p) => p.active)
                      .map((p) => (
                        <option key={p.id} value={p.name}>
                          {p.name}
                        </option>
                      ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="inq-message" className="block text-xs text-[#5C5A55] mb-1">
                  Your Message &amp; Size Details *
                </label>
                <textarea
                  id="inq-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your chest size, event date, or any questions..."
                  className="w-full px-3.5 py-2.5 bg-white border border-[#141413]/15 text-sm text-[#141413] focus:outline-none focus:border-[#141413]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-6 bg-[#141413] text-[#F7F5F2] text-sm font-medium hover:bg-[#2B2A27] transition-colors cursor-pointer"
              >
                Send Request
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
