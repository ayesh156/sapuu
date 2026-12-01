import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { SapuuLogoLockup } from '../brand/SapuuLogoLockup';
import { FiligreeDivider } from '../brand/FiligreeDivider';
import { siteConfig } from '../../config/siteConfig';
import { buildWhatsAppUrl } from '../../utils/formatters';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="w-full max-w-full overflow-x-clip bg-[#FAF3EE] border-t border-[rgba(184,138,59,0.24)] text-[#5E4E47]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-5">
        <FiligreeDivider compact className="mt-0 mb-5" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 pb-6 border-b border-[rgba(184,138,59,0.2)]">
          {/* 1. Brand & WhatsApp */}
          <div className="space-y-3">
            <SapuuLogoLockup compact />
            <p className="text-xs leading-relaxed text-[#5E4E47]">
              Certified natural Ceylon gemstones &amp; 18K/22K fine gold crafted by {siteConfig.legalName}.
            </p>
            <a
              href={buildWhatsAppUrl(
                `Ayubowan ${siteConfig.atelierName} Concierge, I would like to arrange a private gemstone consultation.`
              )}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#2E6F4E] text-white text-xs font-medium hover:opacity-95 transition-opacity"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              WhatsApp Concierge
            </a>
          </div>

          {/* 2. Explore & Pages */}
          <div>
            <h3 className="font-serif text-base font-semibold text-[#2C221E] mb-2.5">
              Explore &amp; Pages
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs">
              <li>
                <Link to="/shop" className="hover:text-[#9E7329] transition-colors">
                  Shop All
                </Link>
              </li>
              <li>
                <Link
                  to="/shop?collection=SIGNATURE_FLORAL"
                  className="hover:text-[#9E7329] transition-colors"
                >
                  Signature Floral
                </Link>
              </li>
              <li>
                <Link
                  to="/shop?category=bridal-sets"
                  className="hover:text-[#9E7329] transition-colors"
                >
                  Bridal Sets
                </Link>
              </li>
              <li>
                <Link
                  to="/shop?category=certified-loose-gems"
                  className="hover:text-[#9E7329] transition-colors"
                >
                  Loose Gems
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#9E7329] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#9E7329] transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/wishlist" className="hover:text-[#9E7329] transition-colors">
                  Wishlist
                </Link>
              </li>
            </ul>
          </div>

          {/* 3. Showroom & Contact */}
          <div>
            <h3 className="font-serif text-base font-semibold text-[#2C221E] mb-2.5">
              {siteConfig.showroomHeading}
            </h3>
            <ul className="space-y-1.5 text-xs">
              <li className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#B88A3B] shrink-0 mt-0.5" />
                <span>{siteConfig.address}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#B88A3B] shrink-0" />
                <a
                  href={siteConfig.phoneHref}
                  className="hover:text-[#9E7329] transition-colors tabular-nums"
                >
                  {siteConfig.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#B88A3B] shrink-0" />
                <a
                  href={siteConfig.emailHref}
                  className="hover:text-[#9E7329] transition-colors truncate"
                >
                  {siteConfig.email}
                </a>
              </li>
            </ul>
          </div>

          {/* 4. Compact Newsletter */}
          <div>
            <h3 className="font-serif text-base font-semibold text-[#2C221E] mb-2.5">
              Private Circle
            </h3>
            <p className="text-xs mb-2.5 leading-relaxed">
              Early access to Ratnapura vault releases.
            </p>
            {subscribed ? (
              <div className="p-2.5 rounded-xl bg-[#FFFDFB] border border-[#2E6F4E]/30 text-[11px] text-[#2E6F4E] flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                <span>You are subscribed to the Private Circle.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex items-center gap-1.5">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  aria-label="Email address for newsletter"
                  className="flex-1 min-w-0 px-3 py-2 rounded-xl bg-[#FFFDFB] border border-[rgba(184,138,59,0.28)] text-xs text-[#2C221E] placeholder-[#8C7A72] focus:outline-none focus:border-[#B88A3B]"
                />
                <button
                  type="submit"
                  className="px-3.5 py-2 rounded-xl bg-[#2C221E] hover:bg-[#B88A3B] text-[#FFFDFB] text-[11px] font-medium uppercase tracking-wider transition-colors shrink-0"
                >
                  Join
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Copyright & Payment Badges */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#8C7A72]">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.legalName} &bull;{' '}
            {siteConfig.shortLocation}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-1.5">
            {['Visa', 'Mastercard', 'PayHere', 'Koko 3x'].map((badge) => (
              <span
                key={badge}
                className="px-2 py-0.5 rounded-md bg-[#FFFDFB] border border-[rgba(184,138,59,0.24)] text-[10px] font-medium text-[#5E4E47]"
              >
                {badge}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
