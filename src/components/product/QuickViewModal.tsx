import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  Heart,
  MessageCircle,
  ShoppingBag,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import type { Product } from '../../types/jewellery';
import { useCurrency } from '../../context/CurrencyContext';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import {
  buildWhatsAppUrl,
  GEMSTONE_TYPE_LABELS,
  METAL_PURITY_LABELS,
} from '../../utils/formatters';
import { LuxuryImage } from '../common/LuxuryImage';

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({
  product,
  onClose,
}) => {
  const { format } = useCurrency();
  const { addItem } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const [selectedSize, setSelectedSize] = useState<string>('');

  if (!product) return null;

  const activeSize =
    selectedSize && product.availableSizes.includes(selectedSize)
      ? selectedSize
      : product.defaultSize;
  const primaryImage =
    product.images.find((i) => i.isPrimary) || product.images[0];
  const mainGem = product.gemstoneSpecs[0];
  const wishlisted = isWishlisted(product.id);

  const whatsappLink = buildWhatsAppUrl(
    `Ayubowan Sapuu Concierge, I would like to inquire about "${product.title}" (SKU: ${product.sku}, listed at ${format(product.priceLkr)}).`
  );

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2C221E]/45 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 12 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-3xl bg-[#FFFDFB] border border-[rgba(184,138,59,0.28)] rounded-3xl shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2 max-h-[90vh] overflow-y-auto"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quick view"
            className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-[#FFFDFB]/90 border border-[rgba(184,138,59,0.25)] flex items-center justify-center text-[#2C221E] hover:bg-[#FAF3EE]"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="bg-[#FAF3EE] aspect-square md:aspect-auto md:h-full">
            <LuxuryImage
              src={primaryImage?.url}
              alt={product.title}
              badgeText={product.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="p-6 sm:p-8 flex flex-col">
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#8C7A72]">
              {product.sku} • {METAL_PURITY_LABELS[product.metalPurity]}
            </span>

            <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-[#2C221E] leading-tight">
              {product.title}
            </h3>

            <p className="mt-1.5 text-sm text-[#5E4E47]">{product.subtitle}</p>

            <div className="mt-4 flex items-baseline gap-3">
              <span className="text-2xl font-semibold text-[#2C221E] tabular-nums">
                {format(product.priceLkr)}
              </span>
              {product.compareAtPriceLkr && (
                <span className="text-sm text-[#8C7A72] line-through tabular-nums">
                  {format(product.compareAtPriceLkr)}
                </span>
              )}
            </div>

            {mainGem && (
              <div className="mt-4 p-3.5 rounded-xl bg-[#FAF3EE] border border-[rgba(184,138,59,0.2)] text-xs text-[#5E4E47] space-y-1">
                <div className="flex items-center gap-1.5 font-medium text-[#2E6F4E]">
                  <Award className="w-3.5 h-3.5" />
                  <span>
                    {mainGem.certificationLab} Certified ({mainGem.certificateNumber})
                  </span>
                </div>
                <p>
                  {GEMSTONE_TYPE_LABELS[mainGem.gemstoneType]} • {mainGem.caratWeight} ct • {mainGem.origin}
                </p>
              </div>
            )}

            <p className="mt-4 text-sm text-[#5E4E47] leading-relaxed line-clamp-3">
              {product.description}
            </p>

            {product.availableSizes.length > 0 && (
              <div className="mt-5">
                <label className="block text-xs font-medium uppercase tracking-wider text-[#5E4E47] mb-2">
                  Select Size / Specification
                </label>
                <div className="flex flex-wrap gap-2">
                  {product.availableSizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                        activeSize === size
                          ? 'bg-[#2C221E] text-[#FFFDFB] border-[#2C221E]'
                          : 'bg-[#FFFDFB] text-[#5E4E47] border-[rgba(184,138,59,0.28)] hover:border-[#B88A3B]'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-6 pt-5 border-t border-[rgba(184,138,59,0.18)] space-y-2.5">
              <div className="flex gap-2.5">
                <button
                  type="button"
                  disabled={product.stockCount === 0}
                  onClick={() => {
                    addItem(product, 1, activeSize);
                    onClose();
                  }}
                  className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#B88A3B] hover:bg-[#9E7329] text-white text-sm font-medium transition-colors disabled:opacity-50"
                >
                  <ShoppingBag className="w-4 h-4" />
                  {product.stockCount === 0 ? 'Sold Out' : 'Add to Bag'}
                </button>
                <button
                  type="button"
                  onClick={() => toggleWishlist(product)}
                  aria-label="Toggle wishlist"
                  className={`w-12 rounded-xl border flex items-center justify-center transition-colors ${
                    wishlisted
                      ? 'bg-[#8B2332] border-[#8B2332] text-white'
                      : 'border-[rgba(184,138,59,0.3)] text-[#5E4E47] hover:text-[#8B2332]'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`} />
                </button>
              </div>

              <div className="flex items-center justify-between gap-3 pt-1">
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#2E6F4E] hover:underline"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  Inquire via WhatsApp
                </a>
                <Link
                  to={`/product/${product.slug}`}
                  onClick={onClose}
                  className="text-xs font-medium text-[#9E7329] hover:underline"
                >
                  View Full Dossier →
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
