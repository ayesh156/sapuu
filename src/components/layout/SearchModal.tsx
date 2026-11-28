import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search, Sparkles, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { productService } from '../../services/productService';
import type { Product } from '../../types/jewellery';
import { useCurrency } from '../../context/CurrencyContext';
import { GEMSTONE_TYPE_LABELS } from '../../utils/formatters';
import { LuxuryImage } from '../common/LuxuryImage';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const { format } = useCurrency();

  useEffect(() => {
    if (!isOpen) return;
    let active = true;
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const found = await productService.getProducts({
          search: query,
          sortBy: 'featured',
        });
        if (active) setResults(found.slice(0, 6));
      } finally {
        if (active) setLoading(false);
      }
    }, 120);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [query, isOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-[#2C221E]/45 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-[#FFFDFB] border border-[rgba(184,138,59,0.28)] rounded-3xl shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-3 px-5 py-4 border-b border-[rgba(184,138,59,0.2)] bg-[#FAF3EE]/60">
              <Search className="w-5 h-5 text-[#B88A3B] shrink-0" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by jewellery title, Ceylon sapphire, Padparadscha, or SKU (e.g. SPU-FLR-101)..."
                className="w-full bg-transparent text-sm sm:text-base text-[#2C221E] placeholder-[#8C7A72] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="text-xs text-[#8C7A72] hover:text-[#2C221E]"
                >
                  Clear
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-[#FBE9E2] text-[#5E4E47]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 max-h-[65vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] uppercase tracking-[0.18em] text-[#8C7A72] flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#B88A3B]" />
                  {query ? 'Instant Matches' : 'Curated Highlights'}
                </span>
                <Link
                  to={`/shop${query ? `?search=${encodeURIComponent(query)}` : ''}`}
                  onClick={onClose}
                  className="text-xs font-medium text-[#B88A3B] hover:text-[#9E7329] inline-flex items-center gap-1"
                >
                  View all in Shop <ArrowRight className="w-3 h-3" />
                </Link>
              </div>

              {loading ? (
                <div className="py-10 text-center text-sm text-[#8C7A72]">
                  Searching the Sapuu vault...
                </div>
              ) : results.length === 0 ? (
                <div className="py-10 text-center">
                  <p className="font-serif text-xl text-[#2C221E]">
                    No pieces matched &ldquo;{query}&rdquo;
                  </p>
                  <p className="mt-1 text-xs text-[#8C7A72]">
                    Try searching &ldquo;Floral&rdquo;, &ldquo;Sapphire&rdquo;, &ldquo;Padparadscha&rdquo;, or &ldquo;22K&rdquo;.
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-[rgba(184,138,59,0.14)]">
                  {results.map((item) => {
                    const img =
                      item.images.find((i) => i.isPrimary) || item.images[0];
                    const gem = item.gemstoneSpecs[0];
                    return (
                      <Link
                        key={item.id}
                        to={`/product/${item.slug}`}
                        onClick={onClose}
                        className="flex items-center gap-4 py-3 px-2 rounded-xl hover:bg-[#FAF3EE] transition-colors group"
                      >
                        <div className="w-14 h-14 rounded-xl overflow-hidden bg-[#FAF3EE] shrink-0 border border-[rgba(184,138,59,0.18)]">
                          <LuxuryImage
                            src={img?.url}
                            alt={item.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-[10px] uppercase tracking-[0.16em] text-[#8C7A72]">
                            {item.sku}
                            {gem ? ` • ${GEMSTONE_TYPE_LABELS[gem.gemstoneType]}` : ''}
                          </p>
                          <h4 className="font-serif text-lg font-medium text-[#2C221E] group-hover:text-[#9E7329] truncate">
                            {item.title}
                          </h4>
                        </div>
                        <div className="text-right shrink-0">
                          <span className="text-sm font-semibold text-[#2C221E] tabular-nums">
                            {format(item.priceLkr)}
                          </span>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
