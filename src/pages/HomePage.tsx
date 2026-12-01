import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Gem,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { categoryService } from '../services/categoryService';
import { productService } from '../services/productService';
import type { Category, Product } from '../types/jewellery';
import { FiligreeDivider } from '../components/brand/FiligreeDivider';
import { ProductCard } from '../components/product/ProductCard';
import { QuickViewModal } from '../components/product/QuickViewModal';
import { LuxuryImage } from '../components/common/LuxuryImage';
import { buildWhatsAppUrl } from '../utils/formatters';
import { useCurrency } from '../context/CurrencyContext';

const GEM_MOTIF_LEGEND = [
  { name: 'Ceylon Garnet / Ruby', color: '#8B2332' },
  { name: 'Amber Sapphire', color: '#C87632' },
  { name: 'Golden Pushparaga', color: '#DFB454' },
  { name: 'Olive Peridot', color: '#8FA354' },
  { name: 'Slate Blue Sapphire', color: '#5B7A88' },
  { name: 'Mauve Pink Sapphire', color: '#B7728C' },
  { name: 'Emerald Leaf', color: '#2E6F4E' },
];

const TESTIMONIALS = [
  {
    quote:
      'My Signature 6-Color Floral Pendant arrived in a silk-ribboned ivory casket with its NGJA dossier. Every marquise stone catches morning light like a miniature garden.',
    author: 'Dilani Jayasuriya',
    location: 'Colombo 07, Sri Lanka',
    piece: 'Signature 6-Color Floral Pendant',
  },
  {
    quote:
      'Sapuu’s gemologist walked us through three unheated Ratnapura sapphires over WhatsApp video before setting our engagement ring in 18K gold. Truly bespoke Sri Lankan luxury.',
    author: 'Roshan & Maya Fernando',
    location: 'London, United Kingdom',
    piece: 'Royal Ceylon Cornflower Blue Sapphire Ring',
  },
  {
    quote:
      'The 22K Kandyan Bridal Suite honoured our family heritage while feeling wonderfully weightless. Insured doorstep courier to Kandy was seamless.',
    author: 'Kavindya Senanayake',
    location: 'Kandy, Sri Lanka',
    piece: 'Kandyan Heritage 22K Bridal Necklace Suite',
  },
];

const LOOKBOOK_IMAGES = [
  {
    url: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=900&q=80',
    caption: 'The 6-Color Floral Garland in Evening Light',
    to: '/shop?collection=SIGNATURE_FLORAL',
  },
  {
    url: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=80',
    caption: 'Unheated Ratnapura Cornflower Blue',
    to: '/shop?collection=ROYAL_CEYLON',
  },
  {
    url: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=80',
    caption: 'Hand-Forged 18K Rose & Yellow Gold',
    to: '/shop?category=necklaces-pendants',
  },
  {
    url: 'https://images.unsplash.com/photo-1610694955371-d4a3e0ce4b52?auto=format&fit=crop&w=900&q=80',
    caption: '22K Kandyan Ceremonial Heirloom Craft',
    to: '/shop?category=bridal-sets',
  },
];

export const HomePage: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(
    null
  );
  const { format } = useCurrency();

  useEffect(() => {
    let active = true;
    Promise.all([
      categoryService.getCategories(),
      productService.getProducts({ sortBy: 'featured' }),
    ]).then(([cats, prods]) => {
      if (!active) return;
      setCategories(cats);
      setProducts(prods);
    });
    return () => {
      active = false;
    };
  }, []);

  const floralCollection = products
    .filter((p) => p.collection === 'SIGNATURE_FLORAL')
    .slice(0, 4);
  const bestSellers = products.filter((p) => p.isBestSeller).slice(0, 4);

  const conciergeWhatsApp = buildWhatsAppUrl(
    'Ayubowan Sapuu Custom Gem Concierge, I would like guidance selecting a certified natural Ceylon gemstone piece.'
  );

  return (
    <div className="w-full max-w-full overflow-x-clip">
      {/* 1. Editorial Hero */}
      <section className="relative w-full max-w-full overflow-x-clip bg-hero-glow border-b border-[rgba(184,138,59,0.2)]">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 space-y-5 sm:space-y-6 text-center lg:text-left min-w-0"
            >
              <div className="inline-flex items-center justify-center gap-1.5 mx-auto lg:mx-0 max-w-full px-3.5 py-1.5 rounded-full bg-[#FBE9E2] border border-[rgba(184,138,59,0.28)] text-[10px] sm:text-xs font-medium uppercase tracking-[0.14em] sm:tracking-[0.2em] text-[#9E7329] text-center leading-relaxed">
                <Sparkles className="w-3.5 h-3.5 text-[#B88A3B] shrink-0" />
                <span>Ceylon Natural Gemstones &bull; 18K &amp; 22K Gold</span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#2C221E] leading-[1.06] tracking-tight">
                Six Ceylon Petals,{' '}
                <span className="italic font-normal text-[#9E7329]">
                  Blooming in Eternal Gold
                </span>
              </h1>

              <p className="text-base sm:text-lg text-[#5E4E47] leading-relaxed max-w-xl mx-auto lg:mx-0">
                Discover the{' '}
                <strong className="font-semibold text-[#2C221E]">
                  Signature 6-Color Natural Gemstone Flower Collection
                </strong>
                —hand-matched Ratnapura garnet, amber, yellow, slate blue &amp; mauve sapphires, peridot, diamond hearts, and emerald leaves set in hallmarked gold.
              </p>

              {/* 6-Color Gemstone Palette Legend */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 pt-1">
                {GEM_MOTIF_LEGEND.map((gem) => (
                  <span
                    key={gem.name}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FFFDFB]/90 border border-[rgba(184,138,59,0.2)] text-[11px] text-[#5E4E47]"
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: gem.color }}
                    />
                    {gem.name}
                  </span>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
                <Link
                  to="/shop"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#B88A3B] hover:bg-[#9E7329] text-white text-sm font-medium shadow-gold transition-all"
                >
                  Explore Collection
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={conciergeWhatsApp}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#FFFDFB] hover:bg-[#FAF3EE] text-[#2C221E] text-sm font-medium border border-[rgba(184,138,59,0.35)] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#2E6F4E]" />
                  Custom Gem Concierge
                </a>
              </div>
            </motion.div>

            {/* Right Visual Showcase with Brand Crest */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 relative flex items-center justify-center"
            >
              <div className="relative w-full max-w-[490px] aspect-square rounded-[2.25rem] p-3 sm:p-5 bg-radial-blush border border-[rgba(184,138,59,0.28)] shadow-luxury">
                <div className="relative w-full h-full rounded-[1.75rem] overflow-hidden bg-[#FFFDFB] border border-[rgba(184,138,59,0.22)]">
                  <img
                    src="/logo-sapuu.png"
                    alt="Sapuu Jewellery Signature 6-Color Floral Wreath Crest"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Floating Atelier Tag */}
                <Link
                  to="/shop?collection=SIGNATURE_FLORAL"
                  className="absolute -bottom-4 left-3 right-3 sm:left-10 sm:right-10 px-4 sm:px-5 py-3 sm:py-3.5 rounded-2xl bg-[#FFFDFB]/95 backdrop-blur-md border border-[rgba(184,138,59,0.3)] shadow-luxury flex items-center justify-between gap-2 sm:gap-3 hover:border-[#B88A3B] transition-colors"
                >
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#8C7A72]">
                      Atelier Spotlight
                    </p>
                    <p className="font-serif text-base sm:text-lg font-semibold text-[#2C221E]">
                      Signature Floral Collection
                    </p>
                  </div>
                  <span className="text-xs font-medium text-[#9E7329] shrink-0">
                    From {format(195000)} →
                  </span>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Shop by Category */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-[11px] uppercase tracking-[0.24em] text-[#9E7329] font-medium">
            Curated Silhouettes
          </span>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#2C221E]">
            Shop by Category
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#5E4E47]">
            From heirloom 22K Kandyan bridal suites to unheated Ratnapura loose sapphires.
          </p>
        </div>

        <FiligreeDivider />

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5">
          {categories.map((cat, idx) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
            >
              <Link
                to={`/shop?category=${cat.slug}`}
                className="group block rounded-2xl overflow-hidden bg-[#FAF3EE] border border-[rgba(184,138,59,0.22)] hover:border-[#B88A3B] hover:shadow-luxury transition-all"
              >
                <div className="aspect-[4/4.3] overflow-hidden bg-[#FBE9E2]">
                  <LuxuryImage
                    src={cat.imageUrl}
                    alt={cat.name}
                    badgeText={cat.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-3.5 text-center bg-[#FFFDFB]">
                  <h3 className="font-serif text-lg font-semibold text-[#2C221E] group-hover:text-[#9E7329] transition-colors leading-tight">
                    {cat.name}
                  </h3>
                  <span className="mt-1 inline-block text-[11px] text-[#8C7A72] group-hover:text-[#B88A3B]">
                    Explore →
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. Signature Floral Collection Showcase */}
      <section className="bg-[#FAF3EE] border-y border-[rgba(184,138,59,0.2)] py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.22em] text-[#9E7329] font-medium">
                <Gem className="w-3.5 h-3.5 text-[#B88A3B]" />
                The Brand Emblem Brought to Life
              </span>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#2C221E]">
                Signature 6-Color Floral Collection
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#5E4E47]">
                Each blossom pairs six hand-calibrated Sri Lankan marquise gemstones around a brilliant diamond heart, flanked by faceted emerald leaves in 18K yellow gold.
              </p>
            </div>
            <Link
              to="/shop?collection=SIGNATURE_FLORAL"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#9E7329] hover:text-[#2C221E] shrink-0"
            >
              View All Floral Pieces <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {floralCollection.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={setQuickViewProduct}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Featured Best Sellers */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-[11px] uppercase tracking-[0.22em] text-[#9E7329] font-medium">
              Collector Favorites
            </span>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#2C221E]">
              Featured Best Sellers
            </h2>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#9E7329] hover:text-[#2C221E]"
          >
            Shop Full Catalogue <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {bestSellers.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickView={setQuickViewProduct}
            />
          ))}
        </div>
      </section>

      {/* 5. Craftsmanship & Trust Strip */}
      <section className="bg-[#F9E6E2]/70 border-y border-[rgba(184,138,59,0.22)] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Award,
                title: 'NGJA & GIA Certified',
                desc: 'Independent gemological dossiers verify natural Ceylon origin & unheated purity.',
              },
              {
                icon: Gem,
                title: '18K & 22K Hallmarked Gold',
                desc: 'Precision-assayed Sri Lankan gold crafted for generational heirloom wear.',
              },
              {
                icon: Sparkles,
                title: 'Lifetime Polishing & Care',
                desc: 'Complimentary ultrasonic cleansing, prong checks & re-polishing at our Makandura, Matara atelier.',
              },
              {
                icon: Truck,
                title: 'Insured Doorstep Delivery',
                desc: 'Armoured & fully insured delivery islandwide across Sri Lanka and worldwide.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="p-5 rounded-2xl bg-[#FFFDFB]/90 border border-[rgba(184,138,59,0.22)] flex items-start gap-4"
              >
                <div className="w-10 h-10 rounded-xl bg-[#FAF3EE] border border-[rgba(184,138,59,0.25)] flex items-center justify-center shrink-0">
                  <item.icon className="w-5 h-5 text-[#B88A3B]" />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-semibold text-[#2C221E]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#5E4E47]">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Heritage & Artisanship */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl p-4 bg-radial-blush border border-[rgba(184,138,59,0.28)] shadow-luxury">
              <img
                src="/logo-sapuu.png"
                alt="Sapuu Heritage Emblem"
                className="w-full rounded-2xl border border-[rgba(184,138,59,0.22)]"
              />
            </div>
          </div>
          <div className="lg:col-span-7 space-y-5">
            <span className="text-[11px] uppercase tracking-[0.24em] text-[#9E7329] font-medium">
              Ratnapura to Makandura, Matara
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#2C221E] leading-tight">
              Ethical Ceylon Sourcing,{' '}
              <span className="italic font-normal text-[#9E7329]">
                Master Goldsmith Hands
              </span>
            </h2>
            <p className="text-base text-[#5E4E47] leading-relaxed">
              Every Sapuu creation begins in the historic gem gravels of Ratnapura and Elahera, where third-generation cutters select stones purely by natural colour saturation and crystalline clarity—never artificial enhancement.
            </p>
            <p className="text-base text-[#5E4E47] leading-relaxed">
              In our Makandura, Matara atelier (Onelka Jewellery Designs), master goldsmiths hand-forge 18K and 22K settings using delicate filigree and micro-claw geometry, ensuring each natural sapphire, ruby, and emerald leaf rests lightly against the skin.
            </p>
            <div className="pt-2 grid grid-cols-3 gap-4 border-t border-[rgba(184,138,59,0.2)]">
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#2C221E]">
                  100%
                </p>
                <p className="text-xs text-[#8C7A72]">
                  Ethically Mined Ceylon Gems
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#2C221E]">
                  NGJA / GIA
                </p>
                <p className="text-xs text-[#8C7A72]">
                  Certified Provenance Dossier
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#2C221E]">
                  3rd Gen
                </p>
                <p className="text-xs text-[#8C7A72]">
                  Sri Lankan Goldsmith Atelier
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Client Testimonials & Editorial Lookbook */}
      <section className="bg-[#FAF3EE] border-t border-[rgba(184,138,59,0.2)] py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-[11px] uppercase tracking-[0.24em] text-[#9E7329] font-medium">
              Collector Voices &amp; Lookbook
            </span>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#2C221E]">
              Worn &amp; Cherished Across the Island
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.author}
                className="p-6 sm:p-7 rounded-2xl bg-[#FFFDFB] border border-[rgba(184,138,59,0.22)] shadow-luxury flex flex-col justify-between"
              >
                <div>
                  <div className="flex gap-1 text-[#B88A3B] mb-4">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <p className="font-serif text-lg italic text-[#2C221E] leading-relaxed">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[rgba(184,138,59,0.16)]">
                  <p className="text-sm font-semibold text-[#2C221E]">
                    {t.author}
                  </p>
                  <p className="text-xs text-[#8C7A72]">
                    {t.location} &bull; {t.piece}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Editorial Lookbook Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {LOOKBOOK_IMAGES.map((item) => (
              <Link
                key={item.caption}
                to={item.to}
                className="group relative aspect-[3/4] rounded-2xl overflow-hidden border border-[rgba(184,138,59,0.24)]"
              >
                <LuxuryImage
                  src={item.url}
                  alt={item.caption}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2C221E]/75 via-[#2C221E]/10 to-transparent flex items-end p-4">
                  <p className="font-serif text-base sm:text-lg text-[#FFFDFB] leading-snug">
                    {item.caption}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-10 text-center">
            <div className="inline-flex items-center gap-2 text-xs text-[#5E4E47] px-4 py-2 rounded-full bg-[#FFFDFB] border border-[rgba(184,138,59,0.24)]">
              <ShieldCheck className="w-4 h-4 text-[#2E6F4E]" />
              <span>
                Every Sapuu order ships with an engraved certificate card &amp; 14-day complimentary resizing.
              </span>
            </div>
          </div>
        </div>
      </section>

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
};
