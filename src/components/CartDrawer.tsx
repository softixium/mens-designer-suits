import React, { useEffect, useState } from 'react';
import { CheckCircle2, Minus, Plus, Trash2, X } from 'lucide-react';
import { CartItem, DemoOrder, Product, SuitSize } from '../types/store';
import {
  calculateCartTotals,
  formatCurrency,
  validateCartForCheckout,
} from '../utils/storeLogic';
import { ResilientImage } from './ResilientImage';

interface CartDrawerProps {
  open: boolean;
  cart: CartItem[];
  products: Product[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, size: SuitSize, quantity: number) => void;
  onRemoveItem: (productId: string, size: SuitSize) => void;
  onCompleteDemoOrder: (customer: {
    customerName: string;
    email: string;
    phone: string;
    shippingCity: string;
    notes: string;
  }) => DemoOrder;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  open,
  cart,
  products,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onCompleteDemoOrder,
}) => {
  const [customerName, setCustomerName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [shippingCity, setShippingCity] = useState('');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<DemoOrder | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const { lineItems, totalItems, subtotal } = calculateCartTotals(cart, products);
  const stockValidation = validateCartForCheckout(cart, products);

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!stockValidation.valid) {
      setFormError(stockValidation.errors[0]);
      return;
    }

    if (!customerName.trim() || !email.trim() || !phone.trim() || !shippingCity.trim()) {
      setFormError('Please enter your full name, email, phone number, and delivery city.');
      return;
    }

    const order = onCompleteDemoOrder({
      customerName: customerName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      shippingCity: shippingCity.trim(),
      notes: notes.trim(),
    });

    setConfirmedOrder(order);
    setCustomerName('');
    setEmail('');
    setPhone('');
    setShippingCity('');
    setNotes('');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="bag-drawer-title"
      className="fixed inset-0 z-50 bg-[#141413]/55 flex justify-end"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-[#F7F5F2] h-full flex flex-col border-l border-[#141413]/15 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-[#141413]/10 flex items-center justify-between">
          <div>
            <h2 id="bag-drawer-title" className="font-editorial text-2xl font-bold text-[#141413]">
              Shopping Bag
            </h2>
            <p className="text-xs text-[#5C5A55] tabular-nums">
              {totalItems} {totalItems === 1 ? 'suit' : 'suits'} selected
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setConfirmedOrder(null);
              onClose();
            }}
            aria-label="Close shopping bag"
            className="p-2 text-[#141413] hover:bg-[#EFECE6] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {confirmedOrder ? (
            <div className="py-6">
              <div className="flex items-center gap-2.5 text-[#166534] mb-3">
                <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  Demo Order Confirmed
                </span>
              </div>
              <h3 className="font-editorial text-2xl font-bold text-[#141413] mb-2">
                Order {confirmedOrder.orderNumber} — Confirmed
              </h3>
              <p className="text-sm text-[#5C5A55] mb-6 leading-relaxed">
                Your demo order has been saved in this browser and suit stock has been updated. You can view this order inside the Admin Portal.
              </p>

              <div className="bg-white border border-[#141413]/10 p-5 space-y-3 text-xs mb-6">
                <div className="flex justify-between">
                  <span className="text-[#5C5A55]">Customer</span>
                  <span className="font-medium text-[#141413]">{confirmedOrder.customerName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#5C5A55]">City</span>
                  <span className="font-medium text-[#141413]">{confirmedOrder.shippingCity}</span>
                </div>
                <div className="border-t border-[#141413]/10 pt-3 space-y-2">
                  {confirmedOrder.items.map((item, idx) => (
                    <div key={idx} className="flex justify-between gap-4">
                      <span className="text-[#141413]">
                        {item.productName} (EU {item.size}) × {item.quantity}
                      </span>
                      <span className="tabular-nums font-medium">
                        {formatCurrency(item.unitPrice * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="border-t border-[#141413]/10 pt-3 flex justify-between text-sm font-semibold text-[#141413]">
                  <span>Total</span>
                  <span className="tabular-nums">{formatCurrency(confirmedOrder.subtotal)}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setConfirmedOrder(null);
                  onClose();
                }}
                className="w-full py-3 bg-[#141413] text-[#F7F5F2] text-xs font-medium hover:bg-[#2B2A27] cursor-pointer"
              >
                Continue Shopping
              </button>
            </div>
          ) : lineItems.length === 0 ? (
            <div className="py-16 text-center">
              <p className="font-editorial text-2xl font-bold text-[#141413] mb-2">
                Your bag is empty
              </p>
              <p className="text-sm text-[#5C5A55] mb-6">
                Browse our ready-to-wear suits to reserve an order or book a fitting.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-3 bg-[#141413] text-[#F7F5F2] text-xs font-medium hover:bg-[#2B2A27] cursor-pointer"
              >
                Shop Suits
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              <ul className="divide-y divide-[#141413]/10">
                {lineItems.map(({ product, size, quantity, availableStock, lineTotal }) => (
                  <li key={`${product.id}-${size}`} className="py-4 first:pt-0 flex gap-4">
                    <div className="w-20 h-28 bg-[#EFECE6] shrink-0 overflow-hidden border border-[#141413]/10">
                      <ResilientImage
                        src={product.imageUrl}
                        alt={product.name}
                        className="w-full h-full object-cover"
                        fallbackLabel={product.name}
                      />
                    </div>
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-editorial text-base font-semibold text-[#141413] leading-snug">
                            {product.name}
                          </h3>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(product.id, size)}
                            aria-label={`Remove ${product.name} size ${size}`}
                            className="text-[#5C5A55] hover:text-[#B91C1C] p-1 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-xs text-[#5C5A55] mt-1 tabular-nums">
                          Size EU {size} · {formatCurrency(product.price)} each
                        </p>
                      </div>

                      <div className="flex items-center justify-between mt-3">
                        <div className="inline-flex items-center border border-[#141413]/20 bg-white">
                          <button
                            type="button"
                            aria-label={`Decrease quantity of ${product.name}`}
                            onClick={() => onUpdateQuantity(product.id, size, quantity - 1)}
                            className="p-1.5 text-[#141413] hover:bg-[#EFECE6] cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-3 text-xs tabular-nums font-medium">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            aria-label={`Increase quantity of ${product.name}`}
                            disabled={quantity >= availableStock}
                            onClick={() => onUpdateQuantity(product.id, size, quantity + 1)}
                            className="p-1.5 text-[#141413] hover:bg-[#EFECE6] disabled:opacity-30 cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <span className="text-sm font-medium text-[#141413] tabular-nums">
                          {formatCurrency(lineTotal)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Demo Reservation Checkout Form */}
              <form
                onSubmit={handleCheckoutSubmit}
                className="pt-6 border-t border-[#141413]/15 space-y-4"
              >
                <div>
                  <h3 className="font-editorial text-lg font-bold text-[#141413] mb-1">
                    Demo Order Checkout
                  </h3>
                  <p className="text-xs text-[#5C5A55]">
                    This is a demo store — no real payment is taken. Submitting saves a sample order and updates stock locally.
                  </p>
                </div>

                {formError && (
                  <p role="alert" className="text-xs text-[#B91C1C] bg-[#FEE2E2] px-3 py-2">
                    {formError}
                  </p>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="checkout-name" className="block text-xs text-[#5C5A55] mb-1">
                      Full Name *
                    </label>
                    <input
                      id="checkout-name"
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Faisal Mahmood"
                      className="w-full px-3 py-2 bg-white border border-[#141413]/15 text-xs text-[#141413] focus:outline-none focus:border-[#141413]"
                    />
                  </div>
                  <div>
                    <label htmlFor="checkout-email" className="block text-xs text-[#5C5A55] mb-1">
                      Email *
                    </label>
                    <input
                      id="checkout-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full px-3 py-2 bg-white border border-[#141413]/15 text-xs text-[#141413] focus:outline-none focus:border-[#141413]"
                    />
                  </div>
                  <div>
                    <label htmlFor="checkout-phone" className="block text-xs text-[#5C5A55] mb-1">
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="checkout-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+92 300 555 0140"
                      className="w-full px-3 py-2 bg-white border border-[#141413]/15 text-xs text-[#141413] focus:outline-none focus:border-[#141413]"
                    />
                  </div>
                  <div>
                    <label htmlFor="checkout-city" className="block text-xs text-[#5C5A55] mb-1">
                      Delivery City *
                    </label>
                    <input
                      id="checkout-city"
                      type="text"
                      value={shippingCity}
                      onChange={(e) => setShippingCity(e.target.value)}
                      placeholder="Lahore / Karachi / Islamabad"
                      className="w-full px-3 py-2 bg-white border border-[#141413]/15 text-xs text-[#141413] focus:outline-none focus:border-[#141413]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="checkout-notes" className="block text-xs text-[#5C5A55] mb-1">
                    Sleeve or Trouser Length Notes
                  </label>
                  <input
                    id="checkout-notes"
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g. Trouser length 40 inches"
                    className="w-full px-3 py-2 bg-white border border-[#141413]/15 text-xs text-[#141413] focus:outline-none focus:border-[#141413]"
                  />
                </div>

                <div className="pt-3 border-t border-[#141413]/10 flex items-center justify-between text-sm font-medium text-[#141413]">
                  <span>Total (Free Alterations Included)</span>
                  <span className="tabular-nums text-base">{formatCurrency(subtotal)}</span>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-6 bg-[#141413] text-[#F7F5F2] text-sm font-medium hover:bg-[#2B2A27] transition-colors cursor-pointer"
                >
                  Place Demo Order
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
