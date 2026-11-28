import React from 'react';
import { Link } from 'react-router-dom';
import { Eye, Heart, ShoppingBag } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Product } from '../../types/jewellery';
import { useCurrency } from '../../context/CurrencyContext';
import { useWishlist } from '../../context/WishlistContext';
import { useCart } from '../../context/CartContext';
import {
  GEMSTONE_TYPE_LABELS,
  METAL_PURITY_LABELS,
} from '../../utils/formatters';
import { LuxuryImage } from '../common/LuxuryImage';

interface ProductCardProps {
  product: Product;
  onQuickView: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onQuickView,
}) => {
  const { format } = useCurrency();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { addItem } = useCart();

  const primaryImage =
    product.images.find((i) => i.isPrimary) || product.images[0];
  const secondaryImage =
    product.images.find((i) => !i.isPrimary) || primaryImage;
  const mainGem = product.gemstoneSpecs[0];
  const wishlisted = isWishlisted(product.id);

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex flex-col bg-[#FFFDFB] border border-[rgba(184,138,59,0.22)] rounded-2xl overflow-hidden transition-all duration-500 hover:shadow-luxury-hover hover:border-[#C9A154]/60"
    >
      {/* Image stage with hover swap */}
      <div className="relative aspect-[4/4.2] w-full overflow-hidden bg-[#FAF3EE]">
        <Link
          to={`/product/${product.slug}`}
          className="block w-full h-full relative"
        >
          <LuxuryImage
            src={primaryImage?.url}
            alt={primaryImage?.alt || product.title}
            badgeText={product.title}
            className="w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-105 group-hover:opacity-0"
          />
          {secondaryImage && (
            <LuxuryImage
              src={secondaryImage.url}
              alt={secondaryImage.alt || product.title}
              badgeText={product.title}
              className="w-full h-full object-cover absolute inset-0 opacity-0 scale-105 transition-all duration-700 ease-out group-hover:opacity-100 group-hover:scale-100"
            />
          )}
        </Link>

        {/* Top badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 pointer-events-none">
          {product.collection === 'SIGNATURE_FLORAL' && (
            <span className="px-2.5 py-1 rounded-full text-[10px] font-medium uppercase tracking-wider bg-[#FFFDFB]/92 backdrop-blur-sm text-[#9E7329] border border-[#B88A3B]/30">
              Signature Floral
            </span>
          )}
          {product.stockCount <= 2 && product.stockCount > 0 && (
            <span className="px-2.5 py-1 rounded-full text-[10px] font-medium uppercase tracking-wider bg-[#FBE9E2]/95 text-[#8B2332] border border-[#8B2332]/20">
              Only {product.stockCount} Left
            </span>
          )}
          {product.stockCount === 0 && (
            <span className="px-2.5 py-1 rounded-full text-[10px] font-medium uppercase tracking-wider bg-[#2C221E]/85 text-[#FFFDFB]">
              Sold Out
            </span>
          )}
        </div>

        {/* Wishlist toggle */}
        <button
          type="button"
          onClick={() => toggleWishlist(product)}
          aria-label={
            wishlisted
              ? `Remove ${product.title} from wishlist`
              : `Save ${product.title} to wishlist`
          }
          className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-md transition-all duration-300 border ${
            wishlisted
              ? 'bg-[#8B2332] text-white border-[#8B2332]'
              : 'bg-[#FFFDFB]/90 text-[#5E4E47] border-[rgba(184,138,59,0.22)] hover:text-[#8B2332] hover:bg-white'
          }`}
        >
          <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`} />
        </button>

        {/* Hover Quick Actions */}
        <div className="absolute inset-x-3 bottom-3 flex items-center gap-2 opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
          <button
            type="button"
            onClick={() => onQuickView(product)}
            className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#FFFDFB]/95 backdrop-blur-md text-[#2C221E] text-xs font-medium border border-[rgba(184,138,59,0.3)] hover:bg-[#FAF3EE] transition-colors"
          >
            <Eye className="w-3.5 h-3.5 text-[#B88A3B]" />
            Quick View
          </button>
          <button
            type="button"
            disabled={product.stockCount === 0}
            onClick={() => addItem(product, 1, product.defaultSize)}
            className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#2C221E] text-[#FFFDFB] text-xs font-medium hover:bg-[#B88A3B] disabled:opacity-45 disabled:cursor-not-allowed transition-colors"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            Add to Bag
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.14em] text-[#8C7A72]">
          <span>{product.sku}</span>
          {mainGem && (
            <span className="text-[#2E6F4E] font-medium">
              {mainGem.caratWeight} ct Natural
            </span>
          )}
        </div>

        <Link
          to={`/product/${product.slug}`}
          className="mt-1.5 font-serif text-xl font-semibold text-[#2C221E] leading-snug hover:text-[#9E7329] transition-colors line-clamp-2"
        >
          {product.title}
        </Link>

        <p className="mt-1 text-xs text-[#5E4E47] line-clamp-1">
          {product.subtitle}
        </p>

        {/* Metal & Gem Pills */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          <span className="px-2 py-0.5 rounded-md text-[11px] bg-[#FAF3EE] text-[#5E4E47] border border-[rgba(184,138,59,0.18)]">
            {METAL_PURITY_LABELS[product.metalPurity]}
          </span>
          {mainGem && (
            <span className="px-2 py-0.5 rounded-md text-[11px] bg-[#FBE9E2] text-[#5E4E47] border border-[rgba(184,138,59,0.18)]">
              {GEMSTONE_TYPE_LABELS[mainGem.gemstoneType]}
            </span>
          )}
        </div>

        <div className="mt-auto pt-4 flex items-baseline justify-between gap-2 border-t border-[rgba(184,138,59,0.14)]">
          <div className="flex items-baseline gap-2">
            <span className="font-sans text-base font-semibold text-[#2C221E] tabular-nums">
              {format(product.priceLkr)}
            </span>
            {product.compareAtPriceLkr &&
              product.compareAtPriceLkr > product.priceLkr && (
                <span className="text-xs text-[#8C7A72] line-through tabular-nums">
                  {format(product.compareAtPriceLkr)}
                </span>
              )}
          </div>
          <Link
            to={`/product/${product.slug}`}
            className="text-xs font-medium text-[#B88A3B] hover:text-[#9E7329] transition-colors"
          >
            Details →
          </Link>
        </div>
      </div>
    </motion.article>
  );
};
