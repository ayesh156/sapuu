import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Award,
  ChevronRight,
  Heart,
  MessageCircle,
  Ruler,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  ZoomIn,
} from 'lucide-react';
import { productService } from '../services/productService';
import type { Product } from '../types/jewellery';
import { useCurrency } from '../context/CurrencyContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import {
  buildWhatsAppUrl,
  COLLECTION_LABELS,
  GEMSTONE_TYPE_LABELS,
  METAL_PURITY_LABELS,
} from '../utils/formatters';
import { LuxuryImage } from '../components/common/LuxuryImage';
import { SizeGuideModal } from '../components/product/SizeGuideModal';
import { ProductCard } from '../components/product/ProductCard';
import { QuickViewModal } from '../components/product/QuickViewModal';
import { FiligreeDivider } from '../components/brand/FiligreeDivider';

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [related, setRelated] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [selectedSize, setSelectedSize] = useState('');
  const [engravingNote, setEngravingNote] = useState('');
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(
    null
  );

  const { format } = useCurrency();
  const { addItem } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();

  useEffect(() => {
    if (!slug) return;
    let active = true;
    setLoading(true);
    setActiveImageIdx(0);
    setZoomed(false);

    productService.getProductBySlug(slug).then(async (found) => {
      if (!active) return;
      setProduct(found);
      if (found) {
        setSelectedSize(found.defaultSize);
        const all = await productService.getProducts({ sortBy: 'featured' });
        if (!active) return;
        const recs = all
          .filter(
            (p) =>
              p.id !== found.id &&
              (p.collection === found.collection ||
                p.categorySlug === found.categorySlug)
          )
          .slice(0, 4);
        setRelated(recs);
      }
      setLoading(false);
    });

    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="aspect-square rounded-3xl bg-[#FAF3EE] animate-pulse" />
          <div className="space-y-4">
            <div className="h-8 w-2/3 bg-[#FAF3EE] rounded-xl animate-pulse" />
            <div className="h-24 w-full bg-[#FAF3EE] rounded-xl animate-pulse" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <h1 className="font-serif text-4xl font-semibold text-[#2C221E]">
          Piece Not Found
        </h1>
        <p className="mt-3 text-[#5E4E47]">
          This creation may have been acquired or moved from our active vault.
        </p>
        <Link
          to="/shop"
          className="mt-6 inline-block px-6 py-3 rounded-xl bg-[#B88A3B] text-white text-sm font-medium"
        >
          Return to Shop
        </Link>
      </div>
    );
  }

  const images = product.images.length > 0 ? product.images : [];
  const activeImage = images[activeImageIdx] || images[0];
  const mainGem = product.gemstoneSpecs[0];
  const wishlisted = isWishlisted(product.id);
  const currentUrl =
    typeof window !== 'undefined' ? window.location.href : '';

  const whatsappInquiry = buildWhatsAppUrl(
    `Ayubowan Sapuu Concierge, I am interested in "${product.title}" (SKU: ${product.sku}, Price: ${format(product.priceLkr)}). Link: ${currentUrl}`
  );

  return (
    <div className="w-full max-w-full overflow-x-clip pb-24 lg:pb-16 bg-[#FFFDFB]">
      {/* Breadcrumb */}
      <div className="border-b border-[rgba(184,138,59,0.16)] bg-[#FAF3EE]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center gap-2 text-xs text-[#8C7A72] overflow-x-auto whitespace-nowrap">
          <Link to="/" className="hover:text-[#9E7329]">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link to="/shop" className="hover:text-[#9E7329]">
            Shop
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link
            to={`/shop?category=${product.categorySlug}`}
            className="hover:text-[#9E7329] capitalize"
          >
            {product.categorySlug.replace(/-/g, ' ')}
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#2C221E] font-medium truncate">
            {product.title}
          </span>
        </div>
      </div>

      {/* Main Product Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Gallery */}
          <div className="lg:col-span-6 space-y-4">
            <div
              onClick={() => setZoomed((z) => !z)}
              className="relative aspect-square rounded-3xl overflow-hidden bg-[#FAF3EE] border border-[rgba(184,138,59,0.24)] cursor-zoom-in group"
            >
              <LuxuryImage
                src={activeImage?.url}
                alt={activeImage?.alt || product.title}
                badgeText={product.title}
                className={`w-full h-full object-cover transition-transform duration-500 ${
                  zoomed
                    ? 'scale-150 cursor-zoom-out'
                    : 'group-hover:scale-105'
                }`}
              />
              <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FFFDFB]/90 backdrop-blur-sm text-[11px] font-medium text-[#2C221E] border border-[rgba(184,138,59,0.25)]">
                <ZoomIn className="w-3.5 h-3.5 text-[#B88A3B]" />
                {zoomed ? 'Click to reset' : 'Click to zoom'}
              </span>
            </div>

            {images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-1">
                {images.map((img, idx) => (
                  <button
                    key={img.id}
                    type="button"
                    onClick={() => setActiveImageIdx(idx)}
                    className={`w-20 h-20 rounded-xl overflow-hidden border-2 shrink-0 transition-all ${
                      activeImageIdx === idx
                        ? 'border-[#B88A3B] shadow-gold'
                        : 'border-[rgba(184,138,59,0.2)] opacity-75 hover:opacity-100'
                    }`}
                  >
                    <LuxuryImage
                      src={img.url}
                      alt={img.alt}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Details & Purchase Controls */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[#8C7A72]">
                <span>{COLLECTION_LABELS[product.collection]}</span>
                <span>&bull;</span>
                <span>SKU: {product.sku}</span>
                <span>&bull;</span>
                <span
                  className={
                    product.stockCount > 0
                      ? 'text-[#2E6F4E] font-semibold'
                      : 'text-[#8B2332] font-semibold'
                  }
                >
                  {product.stockCount > 0
                    ? `In Stock (${product.stockCount} Available)`
                    : 'Currently Sold Out'}
                </span>
              </div>

              <h1 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#2C221E] leading-tight">
                {product.title}
              </h1>
              <p className="mt-2 text-base text-[#5E4E47]">{product.subtitle}</p>
            </div>

            <div className="flex items-baseline gap-3 pb-5 border-b border-[rgba(184,138,59,0.18)]">
              <span className="text-3xl font-semibold text-[#2C221E] tabular-nums">
                {format(product.priceLkr)}
              </span>
              {product.compareAtPriceLkr &&
                product.compareAtPriceLkr > product.priceLkr && (
                  <span className="text-base text-[#8C7A72] line-through tabular-nums">
                    {format(product.compareAtPriceLkr)}
                  </span>
                )}
              <span className="ml-auto text-xs text-[#2E6F4E] font-medium">
                Koko 3× {format(product.priceLkr / 3)}
              </span>
            </div>

            <p className="text-sm sm:text-base text-[#5E4E47] leading-relaxed">
              {product.description}
            </p>

            {/* Size / Chain Selector */}
            {product.availableSizes.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-semibold uppercase tracking-wider text-[#2C221E]">
                    Select Size / Fit
                  </label>
                  <button
                    type="button"
                    onClick={() => setSizeGuideOpen(true)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#9E7329] hover:underline"
                  >
                    <Ruler className="w-3.5 h-3.5" />
                    Size Guide
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.availableSizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2 rounded-xl text-xs font-medium border transition-colors ${
                        selectedSize === size
                          ? 'bg-[#2C221E] text-[#FFFDFB] border-[#2C221E]'
                          : 'bg-[#FAF3EE] text-[#2C221E] border-[rgba(184,138,59,0.28)] hover:border-[#B88A3B]'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Bespoke Engraving / Note */}
            <div>
              <label
                htmlFor="engraving-note"
                className="block text-xs font-semibold uppercase tracking-wider text-[#2C221E] mb-2"
              >
                Complimentary Engraving or Bespoke Note (Optional)
              </label>
              <input
                id="engraving-note"
                type="text"
                maxLength={40}
                value={engravingNote}
                onChange={(e) => setEngravingNote(e.target.value)}
                placeholder="e.g. Initials, wedding date, or clasp preference"
                className="w-full px-4 py-2.5 rounded-xl bg-[#FAF3EE]/70 border border-[rgba(184,138,59,0.26)] text-sm text-[#2C221E] placeholder-[#8C7A72] focus:outline-none focus:border-[#B88A3B]"
              />
            </div>

            {/* Desktop Primary CTAs */}
            <div className="hidden lg:flex items-center gap-3 pt-2">
              <button
                type="button"
                disabled={product.stockCount === 0}
                onClick={() =>
                  addItem(
                    product,
                    1,
                    selectedSize || product.defaultSize,
                    engravingNote
                  )
                }
                className="flex-1 flex items-center justify-center gap-2 py-4 px-6 rounded-xl bg-[#B88A3B] hover:bg-[#9E7329] text-white text-sm font-medium shadow-gold transition-colors disabled:opacity-50"
              >
                <ShoppingBag className="w-4 h-4" />
                {product.stockCount === 0 ? 'Sold Out' : 'Add to Cart'}
              </button>

              <a
                href={whatsappInquiry}
                target="_blank"
                rel="noreferrer"
                className="flex-1 flex items-center justify-center gap-2 py-4 px-6 rounded-xl bg-[#2E6F4E] hover:opacity-95 text-white text-sm font-medium transition-opacity"
              >
                <MessageCircle className="w-4 h-4" />
                Inquire via WhatsApp
              </a>

              <button
                type="button"
                onClick={() => toggleWishlist(product)}
                aria-label="Toggle wishlist"
                className={`w-14 h-[52px] rounded-xl border flex items-center justify-center transition-colors ${
                  wishlisted
                    ? 'bg-[#8B2332] border-[#8B2332] text-white'
                    : 'border-[rgba(184,138,59,0.3)] text-[#5E4E47] hover:text-[#8B2332]'
                }`}
              >
                <Heart className={`w-5 h-5 ${wishlisted ? 'fill-current' : ''}`} />
              </button>
            </div>

            {/* Trust Callout */}
            <div className="p-4 rounded-2xl bg-[#FBE9E2]/65 border border-[rgba(184,138,59,0.22)] grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#5E4E47]">
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-[#B88A3B] shrink-0" />
                <span>Includes original laboratory certificate</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#2E6F4E] shrink-0" />
                <span>Complimentary insured courier</span>
              </div>
            </div>

            {/* Complete Specifications Table */}
            <div className="pt-4">
              <h2 className="font-serif text-2xl font-semibold text-[#2C221E] mb-3 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#B88A3B]" />
                Gemological &amp; Craftsmanship Dossier
              </h2>
              <div className="rounded-2xl overflow-hidden border border-[rgba(184,138,59,0.24)] bg-[#FAF3EE]/45">
                <table className="w-full text-sm">
                  <tbody className="divide-y divide-[rgba(184,138,59,0.16)]">
                    {[
                      [
                        'Gemstone Type',
                        mainGem
                          ? GEMSTONE_TYPE_LABELS[mainGem.gemstoneType]
                          : 'Natural Ceylon Gemstones',
                      ],
                      ['Origin', mainGem?.origin || 'Sri Lanka'],
                      [
                        'Total Carat Weight',
                        mainGem ? `${mainGem.caratWeight} ct` : '—',
                      ],
                      ['Cut & Faceting', mainGem?.cut || '—'],
                      ['Clarity Grade', mainGem?.clarity || '—'],
                      ['Treatment', mainGem?.treatment || 'Natural Unheated'],
                      [
                        'Gold Karat & Weight',
                        `${METAL_PURITY_LABELS[product.metalPurity]}${
                          product.goldWeightGrams > 0
                            ? ` (${product.goldWeightGrams} g)`
                            : ' (Mounting Optional)'
                        }`,
                      ],
                      [
                        'Certification Lab & ID',
                        mainGem
                          ? `${mainGem.certificationLab} — ${mainGem.certificateNumber}`
                          : 'NGJA Verified',
                      ],
                      ['Sapuu SKU', product.sku],
                    ].map(([label, value]) => (
                      <tr key={label}>
                        <th className="py-3 px-4 text-left text-xs font-semibold uppercase tracking-wider text-[#8C7A72] w-2/5">
                          {label}
                        </th>
                        <td className="py-3 px-4 text-xs sm:text-sm font-medium text-[#2C221E]">
                          {value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        {/* Related Recommendations */}
        {related.length > 0 && (
          <section className="mt-20">
            <FiligreeDivider />
            <div className="flex items-end justify-between mb-8">
              <div>
                <span className="text-[11px] uppercase tracking-[0.22em] text-[#9E7329] font-medium">
                  Harmonious Pairings
                </span>
                <h2 className="mt-1 font-serif text-3xl font-semibold text-[#2C221E]">
                  You May Also Adore
                </h2>
              </div>
              <Link
                to="/shop"
                className="text-xs font-medium text-[#9E7329] hover:underline"
              >
                Explore All →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {related.map((item) => (
                <ProductCard
                  key={item.id}
                  product={item}
                  onQuickView={setQuickViewProduct}
                />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Sticky Bottom Mobile Action Bar */}
      <div className="fixed bottom-0 inset-x-0 z-30 lg:hidden bg-[#FFFDFB]/95 backdrop-blur-md border-t border-[rgba(184,138,59,0.28)] px-4 py-3 flex items-center gap-2.5 shadow-2xl">
        <button
          type="button"
          disabled={product.stockCount === 0}
          onClick={() =>
            addItem(
              product,
              1,
              selectedSize || product.defaultSize,
              engravingNote
            )
          }
          className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#B88A3B] text-white text-xs font-semibold disabled:opacity-50"
        >
          <ShoppingBag className="w-4 h-4" />
          Add to Cart
        </button>
        <a
          href={whatsappInquiry}
          target="_blank"
          rel="noreferrer"
          className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#2E6F4E] text-white text-xs font-semibold"
        >
          <MessageCircle className="w-4 h-4" />
          WhatsApp
        </a>
      </div>

      <SizeGuideModal
        isOpen={sizeGuideOpen}
        onClose={() => setSizeGuideOpen(false)}
      />
      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
};
