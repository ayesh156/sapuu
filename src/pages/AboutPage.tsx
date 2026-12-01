import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Gem,
  MapPin,
  MessageCircle,
  Sparkles,
  Truck,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { FiligreeDivider } from '../components/brand/FiligreeDivider';
import { siteConfig } from '../config/siteConfig';
import { buildWhatsAppUrl } from '../utils/formatters';

const TRUST_PILLARS = [
  {
    icon: Award,
    title: '100% Certified Natural Ceylon Gemstones',
    description:
      'Every sapphire, ruby, padparadscha, and multi-gem blossom is ethically sourced in Sri Lanka and accompanied by independent GIA, NGJA, or GIC certification.',
  },
  {
    icon: Gem,
    title: 'Hallmarked 18K & 22K Fine Gold Craftsmanship',
    description:
      'Precision-assayed Sri Lankan gold shaped by master artisans for heirloom durability, luminous polish, and delicate filigree balance.',
  },
  {
    icon: Sparkles,
    title: 'Bespoke Custom Jewellery & Bridal Design Consultations',
    description:
      'Collaborate directly with our Makandura atelier to commission custom engagement rings, Kandyan bridal ensembles, or heirloom restyling.',
  },
  {
    icon: Truck,
    title: 'Lifetime Polishing Care & Insured Islandwide / Worldwide Delivery',
    description:
      'Enjoy complimentary ultrasonic cleaning, annual prong inspections, and fully insured doorstep courier across Sri Lanka and overseas.',
  },
];

export const AboutPage: React.FC = () => {
  return (
    <div className="w-full max-w-full overflow-x-clip bg-[#FFFDFB]">
      {/* 1. Editorial Hero Section */}
      <section className="relative w-full max-w-full overflow-x-clip bg-hero-glow border-b border-[rgba(184,138,59,0.2)] py-12 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-5"
          >
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FBE9E2] border border-[rgba(184,138,59,0.28)] text-[11px] font-medium uppercase tracking-[0.22em] text-[#9E7329]">
              <Sparkles className="w-3.5 h-3.5 text-[#B88A3B]" />
              Rooted in {siteConfig.showroomHeading}
            </span>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#2C221E] leading-[1.08]">
              Sri Lankan Fine Gold &amp;{' '}
              <span className="italic font-normal text-[#9E7329]">
                Natural Gemstone Heritage
              </span>
            </h1>

            <p className="text-base sm:text-lg text-[#5E4E47] max-w-2xl mx-auto leading-relaxed">
              Crafted in Makandura, Matara by{' '}
              <strong className="font-semibold text-[#2C221E]">
                {siteConfig.legalName}
              </strong>
              , Sapuu Jewellery brings together centuries of southern Sri Lankan goldsmithing mastery and ethically sourced Ceylon gemstones.
            </p>
          </motion.div>

          <FiligreeDivider className="mt-8 mb-0" />
        </div>
      </section>

      {/* 2. Our Story & Heritage Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="rounded-3xl p-4 bg-radial-blush border border-[rgba(184,138,59,0.28)] shadow-luxury">
              <img
                src="/logo-sapuu.png"
                alt="Sapuu Jewellery Signature Six-Gem Floral Emblem"
                className="w-full rounded-2xl border border-[rgba(184,138,59,0.22)]"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-5"
          >
            <span className="text-[11px] uppercase tracking-[0.24em] text-[#9E7329] font-medium">
              Our Story &amp; Heritage
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#2C221E] leading-tight">
              The Artistry of {siteConfig.legalName}
            </h2>
            <p className="text-base text-[#5E4E47] leading-relaxed">
              Born from the dedication of{' '}
              <strong className="text-[#2C221E] font-medium">
                {siteConfig.legalName}
              </strong>{' '}
              in Makandura, Matara, our house honours the intimate bond between southern Sri Lanka’s master goldsmiths and the island’s fabled gem fields. Each creation begins with unheated natural sapphires, rubies, garnets, and peridots hand-selected for living radiance.
            </p>
            <p className="text-base text-[#5E4E47] leading-relaxed">
              Our signature six-color marquise gemstone flower motif reflects Sri Lanka’s tropical flora in precious miniature—uniting traditional 22K bridal craftsmanship with quiet, contemporary 18K elegance designed to be treasured across generations.
            </p>

            <div className="pt-4 grid grid-cols-3 gap-4 border-t border-[rgba(184,138,59,0.2)]">
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#2C221E]">
                  100%
                </p>
                <p className="text-xs text-[#8C7A72]">
                  Natural Ceylon Gems
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#2C221E]">
                  18K &amp; 22K
                </p>
                <p className="text-xs text-[#8C7A72]">
                  Assayed Fine Gold
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#2C221E]">
                  Matara
                </p>
                <p className="text-xs text-[#8C7A72]">
                  Makandura Atelier
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. Craftsmanship & Trust Pillars (4 Cards) */}
      <section className="bg-[#FAF3EE] border-y border-[rgba(184,138,59,0.2)] py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-[11px] uppercase tracking-[0.24em] text-[#9E7329] font-medium">
              The Sapuu Standard
            </span>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#2C221E]">
              Four Pillars of Craftsmanship &amp; Trust
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TRUST_PILLARS.map((pillar, idx) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="p-6 rounded-2xl bg-[#FFFDFB] border border-[rgba(184,138,59,0.24)] shadow-luxury flex flex-col"
              >
                <div className="w-11 h-11 rounded-xl bg-[#FBE9E2] border border-[rgba(184,138,59,0.25)] flex items-center justify-center mb-4">
                  <pillar.icon className="w-5 h-5 text-[#B88A3B]" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-[#2C221E] leading-snug">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-xs sm:text-sm text-[#5E4E47] leading-relaxed">
                  {pillar.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Atelier Spotlight & CTA Band */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="rounded-3xl bg-radial-blush border border-[rgba(184,138,59,0.28)] p-8 sm:p-12 text-center shadow-luxury">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFFDFB]/90 border border-[rgba(184,138,59,0.26)] text-xs font-medium text-[#2C221E] mb-4">
            <MapPin className="w-3.5 h-3.5 text-[#B88A3B]" />
            <span>{siteConfig.address}</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#2C221E]">
            Visit Our {siteConfig.showroomHeading}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#5E4E47] max-w-2xl mx-auto leading-relaxed">
            Experience our natural Ceylon gemstones in person or arrange a private bridal &amp; bespoke consultation with {siteConfig.atelierName} at {siteConfig.address}.
          </p>

          <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <Link
              to="/shop"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#B88A3B] hover:bg-[#9E7329] text-white text-sm font-medium shadow-gold transition-colors"
            >
              Explore Collection
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#FFFDFB] hover:bg-[#FAF3EE] text-[#2C221E] text-sm font-medium border border-[rgba(184,138,59,0.35)] transition-colors"
            >
              Contact Our Concierge
            </Link>
            <a
              href={buildWhatsAppUrl(
                `Ayubowan ${siteConfig.atelierName} Concierge, I would like to book a showroom consultation in Makandura, Matara.`
              )}
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#2E6F4E] text-white text-sm font-medium hover:opacity-95 transition-opacity"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp {siteConfig.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
