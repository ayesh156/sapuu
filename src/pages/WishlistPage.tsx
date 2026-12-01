import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { useCurrency } from '../context/CurrencyContext';
import { LuxuryImage } from '../components/common/LuxuryImage';
import { FiligreeDivider } from '../components/brand/FiligreeDivider';
import { METAL_PURITY_LABELS } from '../utils/formatters';

export const WishlistPage: React.FC = () => {
  const { items, removeFromWishlist } = useWishlist();
  const { addItem } = useCart();
  const { format } = useCurrency();

  const handleMoveToCart = (product: (typeof items)[number]) => {
    addItem(product, 1, product.defaultSize);
    removeFromWishlist(product.id);
  };

  return (
    <div className="min-h-[70vh] w-full max-w-full overflow-x-clip bg-[#FFFDFB] py-12 sm:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-[11px] uppercase tracking-[0.24em] text-[#9E7329] font-medium">
            Your Private Vault
          </span>
          <h1 className="mt-2 font-serif text-3xl sm:text-5xl font-semibold text-[#2C221E]">
            Saved Wishlist
          </h1>
          <FiligreeDivider compact />
        </div>

        {items.length === 0 ? (
          <div className="mt-8 py-16 px-6 rounded-3xl bg-[#FAF3EE] border border-[rgba(184,138,59,0.22)] text-center max-w-xl mx-auto">
            <div className="w-14 h-14 rounded-full bg-[#FBE9E2] flex items-center justify-center mx-auto mb-4">
              <Heart className="w-6 h-6 text-[#8B2332]" />
            </div>
            <h2 className="font-serif text-2xl font-semibold text-[#2C221E]">
              No saved creations yet
            </h2>
            <p className="mt-2 text-sm text-[#5E4E47]">
              Tap the heart icon on any Sapuu gemstone piece to curate your personal wishlist.
            </p>
            <Link
              to="/shop"
              className="mt-6 inline-block px-6 py-3 rounded-xl bg-[#B88A3B] hover:bg-[#9E7329] text-white text-sm font-medium transition-colors"
            >
              Explore Jewellery
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((product) => {
              const img =
                product.images.find((i) => i.isPrimary) || product.images[0];
              return (
                <div
                  key={product.id}
                  className="rounded-2xl bg-[#FFFDFB] border border-[rgba(184,138,59,0.24)] overflow-hidden flex flex-col shadow-luxury"
                >
                  <Link
                    to={`/product/${product.slug}`}
                    className="aspect-[4/3.6] bg-[#FAF3EE] overflow-hidden"
                  >
                    <LuxuryImage
                      src={img?.url}
                      alt={product.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </Link>
                  <div className="p-5 flex-1 flex flex-col">
                    <p className="text-[11px] uppercase tracking-[0.16em] text-[#8C7A72]">
                      {product.sku} &bull; {METAL_PURITY_LABELS[product.metalPurity]}
                    </p>
                    <Link
                      to={`/product/${product.slug}`}
                      className="mt-1 font-serif text-xl font-semibold text-[#2C221E] hover:text-[#9E7329]"
                    >
                      {product.title}
                    </Link>
                    <p className="mt-2 text-base font-semibold text-[#2C221E] tabular-nums">
                      {format(product.priceLkr)}
                    </p>

                    <div className="mt-auto pt-4 flex gap-2.5">
                      <button
                        type="button"
                        disabled={product.stockCount === 0}
                        onClick={() => handleMoveToCart(product)}
                        className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#2C221E] hover:bg-[#B88A3B] text-white text-xs font-medium transition-colors disabled:opacity-50"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        Move to Cart
                      </button>
                      <button
                        type="button"
                        onClick={() => removeFromWishlist(product.id)}
                        aria-label={`Remove ${product.title}`}
                        className="px-3 py-2.5 rounded-xl border border-[rgba(184,138,59,0.28)] text-[#8C7A72] hover:text-[#8B2332] hover:border-[#8B2332]/40 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
