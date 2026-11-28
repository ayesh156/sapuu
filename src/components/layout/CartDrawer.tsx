import React from 'react';
import { Link } from 'react-router-dom';
import {
  Gift,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useCart } from '../../context/CartContext';
import { useCurrency } from '../../context/CurrencyContext';
import { LuxuryImage } from '../common/LuxuryImage';

export const CartDrawer: React.FC = () => {
  const {
    items,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeItem,
    giftWrapping,
    setGiftWrapping,
    giftMessage,
    setGiftMessage,
    subtotalLkr,
    shippingFeeLkr,
    freeShippingThresholdLkr,
    totalLkr,
  } = useCart();
  const { format } = useCurrency();

  const remainingForFreeShipping = Math.max(
    0,
    freeShippingThresholdLkr - subtotalLkr
  );
  const progressPct = Math.min(
    100,
    Math.round((subtotalLkr / freeShippingThresholdLkr) * 100)
  );

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeDrawer}
            className="fixed inset-0 bg-[#2C221E]/45 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-md bg-[#FFFDFB] h-full flex flex-col shadow-2xl border-l border-[rgba(184,138,59,0.25)]"
            aria-label="Shopping Bag"
          >
            {/* Blush Drawer Header */}
            <div className="px-6 py-5 bg-[#F9E6E2] border-b border-[rgba(184,138,59,0.22)] flex items-center justify-between">
              <div>
                <h2 className="font-serif text-2xl font-semibold text-[#2C221E]">
                  Your Jewellery Bag
                </h2>
                <p className="text-xs text-[#5E4E47]">
                  Insured delivery from our Makandura, Matara Showroom
                </p>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close bag"
                className="w-9 h-9 rounded-full bg-[#FFFDFB]/80 flex items-center justify-center text-[#2C221E] hover:bg-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Free Insured Shipping Meter */}
            <div className="px-6 py-3 bg-[#FAF3EE] border-b border-[rgba(184,138,59,0.16)]">
              <div className="flex items-center justify-between text-xs text-[#5E4E47] mb-1.5">
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#2E6F4E]" />
                  {remainingForFreeShipping === 0
                    ? 'Complimentary Insured Islandwide Delivery Unlocked'
                    : `Add ${format(remainingForFreeShipping)} for complimentary insured delivery`}
                </span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-[#F5D6D0] overflow-hidden">
                <div
                  className="h-full bg-[#B88A3B] transition-all duration-500"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-[#FBE9E2] flex items-center justify-center mb-4">
                    <ShoppingBag className="w-7 h-7 text-[#B88A3B]" />
                  </div>
                  <h3 className="font-serif text-2xl text-[#2C221E]">
                    Your bag is empty
                  </h3>
                  <p className="mt-1.5 text-sm text-[#5E4E47] max-w-xs">
                    Explore our 6-Color Signature Floral creations and certified Ceylon sapphires.
                  </p>
                  <Link
                    to="/shop"
                    onClick={closeDrawer}
                    className="mt-6 px-6 py-3 rounded-xl bg-[#2C221E] text-[#FFFDFB] text-sm font-medium hover:bg-[#B88A3B] transition-colors"
                  >
                    Explore Collection
                  </Link>
                </div>
              ) : (
                <>
                  {items.map((item) => {
                    const primaryImg =
                      item.product.images.find((i) => i.isPrimary) ||
                      item.product.images[0];
                    return (
                      <div
                        key={item.id}
                        className="flex gap-4 pb-4 border-b border-[rgba(184,138,59,0.16)]"
                      >
                        <Link
                          to={`/product/${item.product.slug}`}
                          onClick={closeDrawer}
                          className="w-20 h-20 rounded-xl overflow-hidden bg-[#FAF3EE] shrink-0 border border-[rgba(184,138,59,0.2)]"
                        >
                          <LuxuryImage
                            src={primaryImg?.url}
                            alt={item.product.title}
                            className="w-full h-full object-cover"
                          />
                        </Link>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <Link
                              to={`/product/${item.product.slug}`}
                              onClick={closeDrawer}
                              className="font-serif text-base font-semibold text-[#2C221E] hover:text-[#9E7329] leading-snug line-clamp-2"
                            >
                              {item.product.title}
                            </Link>
                            <button
                              type="button"
                              onClick={() => removeItem(item.id)}
                              aria-label="Remove item"
                              className="text-[#8C7A72] hover:text-[#8B2332] p-1"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>

                          <p className="text-[11px] text-[#8C7A72] mt-0.5">
                            {item.product.sku} • {item.selectedSize}
                          </p>
                          {item.engravingNote && (
                            <p className="text-[11px] text-[#9E7329] italic mt-0.5">
                              Engraving: &ldquo;{item.engravingNote}&rdquo;
                            </p>
                          )}

                          <div className="mt-3 flex items-center justify-between">
                            <div className="inline-flex items-center border border-[rgba(184,138,59,0.28)] rounded-lg bg-[#FFFDFB]">
                              <button
                                type="button"
                                onClick={() =>
                                  updateQuantity(item.id, item.quantity - 1)
                                }
                                aria-label="Decrease quantity"
                                className="w-7 h-7 flex items-center justify-center text-[#5E4E47] hover:text-[#2C221E]"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="w-7 text-center text-xs font-medium tabular-nums">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  updateQuantity(item.id, item.quantity + 1)
                                }
                                aria-label="Increase quantity"
                                className="w-7 h-7 flex items-center justify-center text-[#5E4E47] hover:text-[#2C221E]"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                            <span className="text-sm font-semibold text-[#2C221E] tabular-nums">
                              {format(item.product.priceLkr * item.quantity)}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}

                  {/* Complimentary Luxury Gift Wrapping */}
                  <div className="p-4 rounded-2xl bg-[#FAF3EE] border border-[rgba(184,138,59,0.22)] space-y-3">
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={giftWrapping}
                        onChange={(e) => setGiftWrapping(e.target.checked)}
                        className="mt-1 rounded border-[#B88A3B] text-[#B88A3B] focus:ring-[#B88A3B]"
                      />
                      <div className="text-xs">
                        <span className="font-medium text-[#2C221E] flex items-center gap-1.5">
                          <Gift className="w-3.5 h-3.5 text-[#B88A3B]" />
                          Complimentary Sapuu Silk-Ribbon Gift Box
                        </span>
                        <p className="text-[#5E4E47] mt-0.5">
                          Includes wax-sealed cream presentation box & certificate dossier.
                        </p>
                      </div>
                    </label>

                    {giftWrapping && (
                      <textarea
                        rows={2}
                        value={giftMessage}
                        onChange={(e) => setGiftMessage(e.target.value)}
                        placeholder="Add a personal handwritten card message (optional)..."
                        className="w-full rounded-xl bg-[#FFFDFB] border border-[rgba(184,138,59,0.22)] px-3 py-2 text-xs text-[#2C221E] placeholder-[#8C7A72] focus:outline-none focus:border-[#B88A3B]"
                      />
                    )}
                  </div>
                </>
              )}
            </div>

            {/* Footer totals */}
            {items.length > 0 && (
              <div className="p-6 border-t border-[rgba(184,138,59,0.22)] bg-[#FFFDFB] space-y-3">
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-[#5E4E47]">
                    <span>Subtotal</span>
                    <span className="tabular-nums font-medium">
                      {format(subtotalLkr)}
                    </span>
                  </div>
                  <div className="flex justify-between text-[#5E4E47]">
                    <span>Insured Courier</span>
                    <span className="tabular-nums font-medium text-[#2E6F4E]">
                      {shippingFeeLkr === 0
                        ? 'Complimentary'
                        : format(shippingFeeLkr)}
                    </span>
                  </div>
                  <div className="flex justify-between text-base font-semibold text-[#2C221E] pt-2 border-t border-[rgba(184,138,59,0.16)]">
                    <span>Estimated Total</span>
                    <span className="tabular-nums">{format(totalLkr)}</span>
                  </div>
                </div>

                <Link
                  to="/checkout"
                  onClick={closeDrawer}
                  className="w-full flex items-center justify-center py-3.5 px-6 rounded-xl bg-[#B88A3B] hover:bg-[#9E7329] text-white text-sm font-medium shadow-gold transition-colors"
                >
                  Proceed to Checkout
                </Link>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
