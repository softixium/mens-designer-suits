import React, { useEffect, useState } from 'react';
import { Check, Minus, Plus, Ruler, X } from 'lucide-react';
import { Collection, Product, SUIT_SIZES, SuitSize } from '../types/store';
import { formatCurrency, getStockStatus } from '../utils/storeLogic';
import { ResilientImage } from './ResilientImage';

interface ProductDetailModalProps {
  product: Product | null;
  collection?: Collection;
  lowStockThreshold: number;
  onClose: () => void;
  onAddToCart: (productId: string, size: SuitSize, quantity: number) => void;
  onInquireProduct: (productName: string) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  collection,
  lowStockThreshold,
  onClose,
  onAddToCart,
  onInquireProduct,
}) => {
  const [selectedSize, setSelectedSize] = useState<SuitSize>('50');
  const [quantity, setQuantity] = useState(1);
  const [showFitGuide, setShowFitGuide] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    if (!product) return;
    const firstAvailable =
      SUIT_SIZES.find((s) => (product.inventory[s] ?? 0) > 0) ?? '50';
    setSelectedSize(firstAvailable);
    setQuantity(1);
    setShowFitGuide(false);
    setJustAdded(false);
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product) return null;

  const sizeStock = Math.max(0, product.inventory[selectedSize] ?? 0);
  const stockStatus = getStockStatus(sizeStock, lowStockThreshold);

  const handleSizePick = (size: SuitSize) => {
    setSelectedSize(size);
    const maxAvail = Math.max(1, product.inventory[size] ?? 0);
    setQuantity((prev) => Math.min(prev, maxAvail));
    setJustAdded(false);
  };

  const handleAdd = () => {
    if (sizeStock <= 0) return;
    onAddToCart(product.id, selectedSize, Math.min(quantity, sizeStock));
    setJustAdded(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-modal-title"
      className="fixed inset-0 z-50 bg-[#141413]/65 backdrop-blur-xs flex items-center justify-center p-0 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="bg-[#F7F5F2] w-full max-w-5xl min-h-screen sm:min-h-0 sm:max-h-[90vh] overflow-y-auto border border-[#141413]/15 relative grid grid-cols-1 lg:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close suit details"
          className="absolute top-4 right-4 z-10 p-2 bg-[#F7F5F2] border border-[#141413]/15 text-[#141413] hover:bg-[#141413] hover:text-[#F7F5F2] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Sticky Left Gallery */}
        <div className="lg:col-span-6 bg-[#EFECE6] border-b lg:border-b-0 lg:border-r border-[#141413]/10">
          <div className="aspect-[3/4] w-full h-full">
            <ResilientImage
              src={product.imageUrl}
              alt={product.name}
              className="w-full h-full object-cover object-center"
              fallbackLabel={product.name}
            />
          </div>
        </div>

        {/* Contiguous Right Purchase Module */}
        <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs text-[#5C5A55] mb-3 pr-10">
              <span>{collection?.name ?? 'Signature Collection'}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{product.sku}</span>
            </div>

            <h2
              id="pdp-modal-title"
              className="font-editorial text-3xl sm:text-4xl font-medium text-[#141413] leading-tight mb-3"
            >
              {product.name}
            </h2>

            <p className="text-xl font-medium text-[#141413] tabular-nums mb-5">
              {formatCurrency(product.price)}
            </p>

            <p className="text-sm text-[#5C5A55] leading-relaxed mb-6">
              {product.description}
            </p>

            {/* Tailoring Specs */}
            <dl className="grid grid-cols-2 gap-x-6 gap-y-3 py-4 border-y border-[#141413]/10 text-xs mb-6">
              <div>
                <dt className="text-[#5C5A55]">Fabric</dt>
                <dd className="font-medium text-[#141413] mt-0.5">{product.fabric}</dd>
              </div>
              <div>
                <dt className="text-[#5C5A55]">Origin</dt>
                <dd className="font-medium text-[#141413] mt-0.5">{product.mill}</dd>
              </div>
              <div>
                <dt className="text-[#5C5A55]">Fit</dt>
                <dd className="font-medium text-[#141413] mt-0.5">{product.fit}</dd>
              </div>
              <div>
                <dt className="text-[#5C5A55]">Style</dt>
                <dd className="font-medium text-[#141413] mt-0.5">{product.construction}</dd>
              </div>
            </dl>

            {/* Size Selector */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-2.5">
                <span className="text-xs font-medium text-[#141413]">
                  Select Size (EU 46–56)
                </span>
                <button
                  type="button"
                  onClick={() => setShowFitGuide((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 text-xs text-[#5C5A55] hover:text-[#141413] underline underline-offset-4 cursor-pointer"
                >
                  <Ruler className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{showFitGuide ? 'Hide Size Guide' : 'Size Guide'}</span>
                </button>
              </div>

              <div className="grid grid-cols-6 gap-2" role="radiogroup" aria-label="Suit size">
                {SUIT_SIZES.map((size) => {
                  const avail = product.inventory[size] ?? 0;
                  const isSelected = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      aria-label={`Size ${size}, ${avail > 0 ? `${avail} available` : 'sold out'}`}
                      onClick={() => handleSizePick(size)}
                      className={`py-2.5 text-xs font-medium tabular-nums border transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#141413] text-[#F7F5F2] border-[#141413]'
                          : avail === 0
                            ? 'bg-[#EFECE6]/60 text-[#5C5A55]/50 border-[#141413]/10 line-through'
                            : 'bg-white text-[#141413] border-[#141413]/20 hover:border-[#141413]'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>

              {/* Explicit Text + Status Color Feedback */}
              <p className="text-xs mt-2.5 tabular-nums">
                {stockStatus === 'out_of_stock' ? (
                  <span className="text-[#B91C1C] font-medium">
                    Size {selectedSize} — Out of Stock
                  </span>
                ) : stockStatus === 'low_stock' ? (
                  <span className="text-[#9A5B13] font-medium">
                    Size {selectedSize} — Only {sizeStock} left
                  </span>
                ) : (
                  <span className="text-[#166534] font-medium">
                    Size {selectedSize} — In Stock ({sizeStock} ready)
                  </span>
                )}
              </p>

              {showFitGuide && (
                <div className="mt-3 p-3.5 bg-[#EFECE6] border border-[#141413]/10 text-xs text-[#5C5A55]">
                  <p className="font-medium text-[#141413] mb-1.5">
                    Chest Size Guide (Inches / EU)
                  </p>
                  <p className="tabular-nums leading-relaxed">
                    EU 46 (Chest 36&quot; / S) · EU 48 (Chest 38&quot; / M) · EU 50 (Chest 40&quot; / L) · EU 52 (Chest 42&quot; / XL) · EU 54 (Chest 44&quot; / XXL) · EU 56 (Chest 46&quot;). Free sleeve &amp; trouser length alterations included.
                  </p>
                </div>
              )}
            </div>

            {/* Quantity & Primary CTA */}
            <div className="flex flex-col sm:flex-row items-stretch gap-3 mb-6">
              <div className="inline-flex items-center justify-between border border-[#141413]/20 bg-white px-2">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  disabled={quantity <= 1 || sizeStock === 0}
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="p-2.5 text-[#141413] disabled:opacity-35 cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="px-4 text-xs font-medium tabular-nums">
                  {sizeStock === 0 ? 0 : quantity}
                </span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  disabled={quantity >= sizeStock || sizeStock === 0}
                  onClick={() => setQuantity((q) => Math.min(sizeStock, q + 1))}
                  className="p-2.5 text-[#141413] disabled:opacity-35 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="button"
                disabled={sizeStock <= 0}
                onClick={handleAdd}
                className="flex-1 py-3.5 px-6 bg-[#141413] text-[#F7F5F2] text-sm font-medium hover:bg-[#2B2A27] disabled:bg-[#141413]/30 disabled:cursor-not-allowed transition-colors cursor-pointer inline-flex items-center justify-center gap-2"
              >
                {justAdded ? (
                  <>
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>Added to Bag</span>
                  </>
                ) : sizeStock > 0 ? (
                  <span>Add to Bag — {formatCurrency(product.price * quantity)}</span>
                ) : (
                  <span>Out of Stock</span>
                )}
              </button>
            </div>

            {/* Garment Details */}
            {product.details.length > 0 && (
              <ul className="space-y-1.5 text-xs text-[#5C5A55] border-t border-[#141413]/10 pt-5">
                {product.details.map((detail, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span aria-hidden="true" className="text-[#8A6238]">—</span>
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="pt-6 mt-6 border-t border-[#141413]/10 flex items-center justify-between gap-4">
            <span className="text-xs text-[#5C5A55]">
              Need custom measurements or advice?
            </span>
            <button
              type="button"
              onClick={() => {
                onClose();
                onInquireProduct(product.name);
              }}
              className="text-xs font-medium text-[#141413] underline underline-offset-4 hover:text-[#8A6238] cursor-pointer whitespace-nowrap"
            >
              Ask About This Suit
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
