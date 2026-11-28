import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  Heart,
  Menu,
  Phone,
  Search,
  ShoppingBag,
  Sparkles,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { SapuuLogoLockup } from '../brand/SapuuLogoLockup';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useCurrency } from '../../context/CurrencyContext';
import { siteConfig } from '../../config/siteConfig';
import { SearchModal } from './SearchModal';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'Signature Floral', to: '/shop?collection=SIGNATURE_FLORAL' },
  { label: 'Bridal', to: '/shop?category=bridal-sets' },
  { label: 'Loose Gems', to: '/shop?category=certified-loose-gems' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact Us', to: '/contact' },
];

export const Header: React.FC = () => {
  const { itemCount, openDrawer } = useCart();
  const { count: wishlistCount } = useWishlist();
  const { currency, toggleCurrency } = useCurrency();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="bg-[#2C221E] text-[#FAF3EE] text-[11px] sm:text-xs py-2 px-4 text-center tracking-wide border-b border-[#B88A3B]/30">
        <p className="inline-flex items-center justify-center gap-2 font-sans">
          <Sparkles className="w-3 h-3 text-[#D7B265] shrink-0" />
          <span>
            100% Certified Natural Ceylon Gems &bull; Insured Islandwide &amp; Worldwide Delivery
          </span>
        </p>
      </div>

      {/* Sticky Glassmorphic Header */}
      <header className="sticky top-0 z-40 bg-[#FFFDFB]/88 backdrop-blur-md border-b border-[rgba(184,138,59,0.22)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4">
          {/* Mobile menu button */}
          <div className="flex items-center lg:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="p-2 -ml-2 rounded-xl text-[#2C221E] hover:bg-[#FAF3EE]"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>

          {/* Brand Lockup */}
          <Link to="/" className="shrink-0" aria-label="Sapuu Jewellery Home">
            <SapuuLogoLockup compact />
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="hidden lg:flex items-center gap-6"
            aria-label="Primary Navigation"
          >
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.label}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `text-[13px] font-medium tracking-wide transition-colors whitespace-nowrap ${
                    isActive && !item.to.includes('?')
                      ? 'text-[#9E7329]'
                      : 'text-[#5E4E47] hover:text-[#9E7329]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Right Utilities */}
          <div className="flex items-center gap-1.5 sm:gap-2.5">
            {/* Currency Toggle */}
            <button
              type="button"
              onClick={toggleCurrency}
              aria-label="Toggle display currency between LKR and USD"
              className="px-2.5 py-1.5 rounded-full text-[11px] font-semibold tracking-wider border border-[rgba(184,138,59,0.3)] bg-[#FAF3EE] text-[#2C221E] hover:border-[#B88A3B] transition-colors"
            >
              {currency === 'LKR' ? 'LKR' : 'USD'}
            </button>

            {/* Search */}
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search jewellery"
              className="w-9 h-9 rounded-full flex items-center justify-center text-[#2C221E] hover:bg-[#FAF3EE] transition-colors"
            >
              <Search className="w-[18px] h-[18px]" />
            </button>

            {/* Wishlist */}
            <Link
              to="/wishlist"
              aria-label="Wishlist"
              className="relative w-9 h-9 rounded-full flex items-center justify-center text-[#2C221E] hover:bg-[#FAF3EE] transition-colors"
            >
              <Heart className="w-[18px] h-[18px]" />
              {wishlistCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[17px] h-[17px] px-1 rounded-full bg-[#8B2332] text-white text-[10px] font-semibold flex items-center justify-center tabular-nums">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* Cart Trigger */}
            <button
              type="button"
              onClick={openDrawer}
              aria-label="Open shopping bag"
              className="relative inline-flex items-center gap-2 pl-2.5 pr-3 py-1.5 rounded-full bg-[#FAF3EE] border border-[rgba(184,138,59,0.28)] text-[#2C221E] hover:border-[#B88A3B] transition-colors"
            >
              <ShoppingBag className="w-4 h-4 text-[#B88A3B]" />
              <span className="text-xs font-semibold tabular-nums">
                {itemCount}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Left Slide-Out Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 flex lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-[#2C221E]/45 backdrop-blur-sm"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 w-80 max-w-[85vw] bg-[#FFFDFB] h-full flex flex-col border-r border-[rgba(184,138,59,0.25)] shadow-2xl"
              aria-label="Mobile Navigation Drawer"
            >
              <div className="px-6 py-4 bg-[#F9E6E2] border-b border-[rgba(184,138,59,0.22)] flex items-center justify-between">
                <SapuuLogoLockup compact />
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close menu"
                  className="w-9 h-9 rounded-full bg-[#FFFDFB]/80 flex items-center justify-center text-[#2C221E]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <nav className="flex-1 overflow-y-auto px-5 py-4 space-y-1">
                {NAV_ITEMS.map((item) => (
                  <Link
                    key={item.label}
                    to={item.to}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-2.5 px-3 rounded-xl font-serif text-xl text-[#2C221E] hover:bg-[#FAF3EE] hover:text-[#9E7329] transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
                <Link
                  to="/wishlist"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-2.5 px-3 rounded-xl font-serif text-xl text-[#2C221E] hover:bg-[#FAF3EE] hover:text-[#9E7329] transition-colors"
                >
                  Saved Wishlist ({wishlistCount})
                </Link>
              </nav>

              <div className="p-5 border-t border-[rgba(184,138,59,0.2)] bg-[#FAF3EE] text-xs text-[#5E4E47] space-y-1.5">
                <p className="font-semibold text-[#2C221E]">
                  {siteConfig.showroomHeading}
                </p>
                <p>{siteConfig.address}</p>
                <a
                  href={siteConfig.phoneHref}
                  className="inline-flex items-center gap-1.5 font-medium text-[#2C221E] hover:text-[#9E7329] tabular-nums"
                >
                  <Phone className="w-3.5 h-3.5 text-[#B88A3B]" />
                  {siteConfig.phoneDisplay}
                </a>
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={toggleCurrency}
                    className="text-[#9E7329] font-semibold hover:underline"
                  >
                    Display Currency: {currency === 'LKR' ? 'LKR / USD' : 'USD / LKR'} ({currency})
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
};
