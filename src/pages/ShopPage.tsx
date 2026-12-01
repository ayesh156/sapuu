import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, Sparkles, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { categoryService } from '../services/categoryService';
import { productService } from '../services/productService';
import type {
  Category,
  GemstoneType,
  JewelleryCollection,
  MetalPurity,
  Product,
  SortOption,
} from '../types/jewellery';
import {
  COLLECTION_LABELS,
  GEMSTONE_TYPE_LABELS,
  METAL_PURITY_LABELS,
} from '../utils/formatters';
import { ProductCard } from '../components/product/ProductCard';
import { QuickViewModal } from '../components/product/QuickViewModal';
import { FiligreeDivider } from '../components/brand/FiligreeDivider';
import { useCurrency } from '../context/CurrencyContext';
import {
  SearchableSelect,
  type SelectOption,
} from '../components/ui/searchable-select';

const SORT_OPTIONS: SelectOption[] = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'newest', label: 'Newest Arrivals' },
];

const PRICE_RANGES = [
  { label: 'All Prices', min: undefined, max: undefined },
  { label: 'Under LKR 250,000', min: undefined, max: 250000 },
  { label: 'LKR 250,000 – 550,000', min: 250000, max: 550000 },
  { label: 'LKR 550,000 – 1,000,000', min: 550000, max: 1000000 },
  { label: 'Over LKR 1,000,000', min: 1000000, max: undefined },
];

export const ShopPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(
    null
  );
  const { format } = useCurrency();

  const categorySlug = searchParams.get('category') || '';
  const collection = (searchParams.get('collection') || '') as
    | JewelleryCollection
    | '';
  const gemstoneType = (searchParams.get('gemstone') || '') as
    | GemstoneType
    | '';
  const metalPurity = (searchParams.get('metal') || '') as MetalPurity | '';
  const minPrice = searchParams.get('minPrice')
    ? Number(searchParams.get('minPrice'))
    : undefined;
  const maxPrice = searchParams.get('maxPrice')
    ? Number(searchParams.get('maxPrice'))
    : undefined;
  const inStockOnly = searchParams.get('inStock') === 'true';
  const search = searchParams.get('search') || '';
  const sortBy = (searchParams.get('sort') || 'featured') as SortOption;

  useEffect(() => {
    categoryService.getCategories().then(setCategories);
  }, []);

  useEffect(() => {
    let active = true;
    setLoading(true);
    productService
      .getProducts({
        categorySlug: categorySlug || undefined,
        collection: collection || undefined,
        gemstoneType: gemstoneType || undefined,
        metalPurity: metalPurity || undefined,
        minPriceLkr: minPrice,
        maxPriceLkr: maxPrice,
        inStockOnly,
        search: search || undefined,
        sortBy,
      })
      .then((res) => {
        if (active) {
          setProducts(res);
          setLoading(false);
        }
      });
    return () => {
      active = false;
    };
  }, [
    categorySlug,
    collection,
    gemstoneType,
    metalPurity,
    minPrice,
    maxPrice,
    inStockOnly,
    search,
    sortBy,
  ]);

  const updateParam = (key: string, value?: string) => {
    const next = new URLSearchParams(searchParams);
    if (!value) {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setSearchParams(next);
  };

  const setPriceRange = (min?: number, max?: number) => {
    const next = new URLSearchParams(searchParams);
    if (min !== undefined) next.set('minPrice', String(min));
    else next.delete('minPrice');
    if (max !== undefined) next.set('maxPrice', String(max));
    else next.delete('maxPrice');
    setSearchParams(next);
  };

  const clearAllFilters = () => {
    setSearchParams(new URLSearchParams());
  };

  const activeFilterChips: { label: string; onClear: () => void }[] = [];
  if (categorySlug) {
    const cat = categories.find((c) => c.slug === categorySlug);
    activeFilterChips.push({
      label: `Category: ${cat?.name || categorySlug}`,
      onClear: () => updateParam('category'),
    });
  }
  if (collection) {
    activeFilterChips.push({
      label: `Collection: ${COLLECTION_LABELS[collection]}`,
      onClear: () => updateParam('collection'),
    });
  }
  if (gemstoneType) {
    activeFilterChips.push({
      label: `Gem: ${GEMSTONE_TYPE_LABELS[gemstoneType]}`,
      onClear: () => updateParam('gemstone'),
    });
  }
  if (metalPurity) {
    activeFilterChips.push({
      label: `Metal: ${METAL_PURITY_LABELS[metalPurity]}`,
      onClear: () => updateParam('metal'),
    });
  }
  if (minPrice !== undefined || maxPrice !== undefined) {
    activeFilterChips.push({
      label: `Price: ${minPrice ? format(minPrice) : 'Any'} – ${
        maxPrice ? format(maxPrice) : 'Any'
      }`,
      onClear: () => setPriceRange(undefined, undefined),
    });
  }
  if (inStockOnly) {
    activeFilterChips.push({
      label: 'In Stock Only',
      onClear: () => updateParam('inStock'),
    });
  }
  if (search) {
    activeFilterChips.push({
      label: `Search: "${search}"`,
      onClear: () => updateParam('search'),
    });
  }

  const FilterControls = () => (
    <div className="space-y-6">
      {/* Category */}
      <div>
        <h3 className="font-serif text-lg font-semibold text-[#2C221E] mb-2.5">
          Category
        </h3>
        <div className="space-y-1.5">
          <button
            type="button"
            onClick={() => updateParam('category')}
            className={`w-full text-left px-3 py-2 rounded-xl text-xs font-medium transition-colors ${
              !categorySlug
                ? 'bg-[#FBE9E2] text-[#9E7329] border border-[#B88A3B]/30'
                : 'text-[#5E4E47] hover:bg-[#FAF3EE]'
            }`}
          >
            All Jewellery
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => updateParam('category', cat.slug)}
              className={`w-full text-left px-3 py-2 rounded-xl text-xs font-medium transition-colors ${
                categorySlug === cat.slug
                  ? 'bg-[#FBE9E2] text-[#9E7329] border border-[#B88A3B]/30'
                  : 'text-[#5E4E47] hover:bg-[#FAF3EE]'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Gemstone Type */}
      <div className="pt-4 border-t border-[rgba(184,138,59,0.18)]">
        <h3 className="font-serif text-lg font-semibold text-[#2C221E] mb-2.5">
          Gemstone
        </h3>
        <div className="space-y-1.5">
          {(Object.keys(GEMSTONE_TYPE_LABELS) as GemstoneType[]).map((gem) => (
            <label
              key={gem}
              className="flex items-center gap-2.5 text-xs text-[#5E4E47] cursor-pointer py-1"
            >
              <input
                type="radio"
                name="gemstoneFilter"
                checked={gemstoneType === gem}
                onChange={() =>
                  updateParam('gemstone', gemstoneType === gem ? '' : gem)
                }
                className="text-[#B88A3B] focus:ring-[#B88A3B]"
              />
              <span>{GEMSTONE_TYPE_LABELS[gem]}</span>
            </label>
          ))}
          {gemstoneType && (
            <button
              type="button"
              onClick={() => updateParam('gemstone')}
              className="text-[11px] text-[#9E7329] hover:underline pt-1"
            >
              Reset gemstone
            </button>
          )}
        </div>
      </div>

      {/* Metal Purity */}
      <div className="pt-4 border-t border-[rgba(184,138,59,0.18)]">
        <h3 className="font-serif text-lg font-semibold text-[#2C221E] mb-2.5">
          Metal Purity
        </h3>
        <div className="space-y-1.5">
          {(Object.keys(METAL_PURITY_LABELS) as MetalPurity[]).map((metal) => (
            <label
              key={metal}
              className="flex items-center gap-2.5 text-xs text-[#5E4E47] cursor-pointer py-1"
            >
              <input
                type="radio"
                name="metalFilter"
                checked={metalPurity === metal}
                onChange={() =>
                  updateParam('metal', metalPurity === metal ? '' : metal)
                }
                className="text-[#B88A3B] focus:ring-[#B88A3B]"
              />
              <span>{METAL_PURITY_LABELS[metal]}</span>
            </label>
          ))}
          {metalPurity && (
            <button
              type="button"
              onClick={() => updateParam('metal')}
              className="text-[11px] text-[#9E7329] hover:underline pt-1"
            >
              Reset metal
            </button>
          )}
        </div>
      </div>

      {/* Price Range */}
      <div className="pt-4 border-t border-[rgba(184,138,59,0.18)]">
        <h3 className="font-serif text-lg font-semibold text-[#2C221E] mb-2.5">
          Price Range (LKR)
        </h3>
        <div className="space-y-1.5">
          {PRICE_RANGES.map((range) => {
            const active =
              range.min === minPrice && range.max === maxPrice;
            return (
              <button
                key={range.label}
                type="button"
                onClick={() => setPriceRange(range.min, range.max)}
                className={`w-full text-left px-3 py-1.5 rounded-lg text-xs transition-colors ${
                  active
                    ? 'bg-[#2C221E] text-[#FFFDFB] font-medium'
                    : 'text-[#5E4E47] hover:bg-[#FAF3EE]'
                }`}
              >
                {range.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Availability */}
      <div className="pt-4 border-t border-[rgba(184,138,59,0.18)]">
        <label className="flex items-center justify-between cursor-pointer text-xs font-medium text-[#2C221E]">
          <span>In Stock &amp; Ready to Ship</span>
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) =>
              updateParam('inStock', e.target.checked ? 'true' : '')
            }
            className="rounded border-[#B88A3B] text-[#B88A3B] focus:ring-[#B88A3B]"
          />
        </label>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip bg-[#FFFDFB]">
      {/* Page Banner */}
      <section className="w-full max-w-full overflow-x-clip bg-[#FAF3EE] border-b border-[rgba(184,138,59,0.2)] py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.24em] text-[#9E7329] font-medium">
            <Sparkles className="w-3.5 h-3.5 text-[#B88A3B]" />
            Makandura, Matara Salon
          </span>
          <h1 className="mt-2 font-serif text-3xl sm:text-5xl font-semibold text-[#2C221E]">
            {collection
              ? COLLECTION_LABELS[collection]
              : categorySlug
              ? categories.find((c) => c.slug === categorySlug)?.name ||
                'Fine Jewellery'
              : 'The Complete Collection'}
          </h1>
          <p className="mt-2 text-sm sm:text-base text-[#5E4E47] max-w-2xl mx-auto">
            Certified natural Sri Lankan sapphires, rubies, and botanical fine gold crafted for discerning collectors.
          </p>
          <FiligreeDivider compact className="mt-5 mb-0" />
        </div>
      </section>

      {/* Mobile Sticky Filter & Sort Bar */}
      <div className="sticky top-16 sm:top-[72px] z-30 lg:hidden w-full max-w-full bg-[#FFFDFB]/95 backdrop-blur-md border-b border-[rgba(184,138,59,0.2)] px-3 sm:px-4 py-3 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setMobileFiltersOpen(true)}
          className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-xl bg-[#FAF3EE] border border-[rgba(184,138,59,0.28)] text-xs font-medium text-[#2C221E] shrink-0"
        >
          <SlidersHorizontal className="w-3.5 h-3.5 text-[#B88A3B]" />
          Filters &amp; Sort
          {activeFilterChips.length > 0 && (
            <span className="px-1.5 py-0.5 rounded-full bg-[#B88A3B] text-white text-[10px]">
              {activeFilterChips.length}
            </span>
          )}
        </button>

        <div className="w-36 sm:w-44 shrink-0">
          <SearchableSelect
            id="shop-sort-mobile"
            options={SORT_OPTIONS}
            value={sortBy}
            onValueChange={(val) => updateParam('sort', val)}
            searchable={false}
            placeholder="Sort by"
            className="px-3 py-2 text-xs bg-[#FAF3EE]"
          />
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block lg:col-span-3">
            <div className="sticky top-24 p-6 rounded-2xl bg-[#FAF3EE]/60 border border-[rgba(184,138,59,0.22)]">
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-[rgba(184,138,59,0.18)]">
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2C221E]">
                  Refine Selection
                </span>
                {activeFilterChips.length > 0 && (
                  <button
                    type="button"
                    onClick={clearAllFilters}
                    className="text-xs text-[#9E7329] hover:underline"
                  >
                    Clear All
                  </button>
                )}
              </div>
              <FilterControls />
            </div>
          </aside>

          {/* Product Grid Area */}
          <div className="lg:col-span-9">
            {/* Desktop top bar + active filter chips */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <p className="text-sm text-[#5E4E47]">
                Showing{' '}
                <strong className="text-[#2C221E] tabular-nums">
                  {products.length}
                </strong>{' '}
                certified {products.length === 1 ? 'creation' : 'creations'}
              </p>

              <div className="hidden lg:flex items-center gap-2">
                <span className="text-xs text-[#8C7A72] shrink-0">Sort by:</span>
                <div className="w-48">
                  <SearchableSelect
                    id="shop-sort-desktop"
                    options={SORT_OPTIONS}
                    value={sortBy}
                    onValueChange={(val) => updateParam('sort', val)}
                    searchable={false}
                    placeholder="Sort by"
                    className="px-3.5 py-2 text-xs font-medium bg-[#FAF3EE]"
                  />
                </div>
              </div>
            </div>

            {activeFilterChips.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 mb-6">
                {activeFilterChips.map((chip) => (
                  <button
                    key={chip.label}
                    type="button"
                    onClick={chip.onClear}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FBE9E2] border border-[rgba(184,138,59,0.28)] text-xs font-medium text-[#2C221E] hover:bg-[#F5D6D0] transition-colors"
                  >
                    <span>{chip.label}</span>
                    <X className="w-3 h-3 text-[#8C7A72]" />
                  </button>
                ))}
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="text-xs font-medium text-[#9E7329] hover:underline ml-1"
                >
                  Clear all
                </button>
              </div>
            )}

            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div
                    key={i}
                    className="h-96 rounded-2xl bg-[#FAF3EE] animate-pulse border border-[rgba(184,138,59,0.14)]"
                  />
                ))}
              </div>
            ) : products.length === 0 ? (
              <div className="py-16 px-6 rounded-3xl bg-[#FAF3EE] border border-[rgba(184,138,59,0.22)] text-center">
                <h3 className="font-serif text-2xl font-semibold text-[#2C221E]">
                  No jewellery pieces match your current filters
                </h3>
                <p className="mt-2 text-sm text-[#5E4E47] max-w-md mx-auto">
                  Try adjusting your gemstone, metal, or price filter—or contact our Makandura Concierge for bespoke sourcing.
                </p>
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="mt-6 px-6 py-3 rounded-xl bg-[#2C221E] text-white text-xs font-medium hover:bg-[#B88A3B] transition-colors"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {products.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onQuickView={setQuickViewProduct}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Slide-Up Filter Drawer */}
      <AnimatePresence>
        {mobileFiltersOpen && (
          <div className="fixed inset-0 z-50 flex items-end lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileFiltersOpen(false)}
              className="fixed inset-0 bg-[#2C221E]/45 backdrop-blur-sm"
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 w-full max-h-[85vh] bg-[#FFFDFB] rounded-t-3xl border-t border-[rgba(184,138,59,0.28)] flex flex-col"
            >
              <div className="px-6 py-4 bg-[#F9E6E2] rounded-t-3xl border-b border-[rgba(184,138,59,0.22)] flex items-center justify-between">
                <span className="font-serif text-xl font-semibold text-[#2C221E]">
                  Filter Collection
                </span>
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(false)}
                  aria-label="Close filters"
                  className="w-8 h-8 rounded-full bg-[#FFFDFB] flex items-center justify-center"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="p-6 overflow-y-auto flex-1">
                <FilterControls />
              </div>
              <div className="p-4 border-t border-[rgba(184,138,59,0.2)] flex gap-3 bg-[#FFFDFB]">
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="flex-1 py-3 rounded-xl border border-[rgba(184,138,59,0.3)] text-xs font-medium text-[#2C221E]"
                >
                  Clear All
                </button>
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(false)}
                  className="flex-1 py-3 rounded-xl bg-[#B88A3B] text-white text-xs font-medium"
                >
                  Show {products.length} Pieces
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
};
