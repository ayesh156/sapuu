import { env } from '../config/env';
import type {
  GemstoneType,
  JewelleryCollection,
  MetalPurity,
  PaymentMethod,
} from '../types/jewellery';

export type CurrencyCode = 'LKR' | 'USD';

export function formatPrice(
  priceLkr: number,
  currency: CurrencyCode = 'LKR'
): string {
  if (currency === 'USD') {
    const usd = priceLkr / env.usdExchangeRate;
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(Math.round(usd));
  }

  return `LKR ${new Intl.NumberFormat('en-LK', {
    maximumFractionDigits: 0,
  }).format(Math.round(priceLkr))}`;
}

export const METAL_PURITY_LABELS: Record<MetalPurity, string> = {
  '18K_YELLOW_GOLD': '18K Yellow Gold',
  '22K_YELLOW_GOLD': '22K Heritage Gold',
  '18K_ROSE_GOLD': '18K Rose Gold',
  '18K_WHITE_GOLD': '18K White Gold',
};

export const GEMSTONE_TYPE_LABELS: Record<GemstoneType, string> = {
  CEYLON_BLUE_SAPPHIRE: 'Ceylon Blue Sapphire',
  PADPARADSCHA_SAPPHIRE: 'Padparadscha Sapphire',
  PINK_SAPPHIRE: 'Pink Sapphire',
  YELLOW_SAPPHIRE: 'Yellow Sapphire',
  CEYLON_RUBY: 'Ceylon Ruby',
  EMERALD: 'Natural Emerald',
  MULTI_GEM_SIGNATURE: 'Multi-Gem Signature',
};

export const COLLECTION_LABELS: Record<JewelleryCollection, string> = {
  SIGNATURE_FLORAL: 'Signature Floral',
  ROYAL_CEYLON: 'Royal Ceylon',
  BRIDAL_HERITAGE: 'Bridal Heritage',
  RATNAPURA_VAULT: 'Ratnapura Vault',
  EVERYDAY_FINE: 'Everyday Fine',
};

export const PAYMENT_METHOD_LABELS: Record<PaymentMethod, string> = {
  PAYHERE_CARD: 'PayHere Visa / Mastercard',
  KOKO_INSTALLMENTS: 'Koko — 3 Interest-Free Installments',
  BANK_TRANSFER: 'Direct Bank Transfer (Sri Lanka)',
  CASH_ON_DELIVERY: 'Insured Cash on Delivery',
};

export const SRI_LANKA_DISTRICTS = [
  'Ampara',
  'Anuradhapura',
  'Badulla',
  'Batticaloa',
  'Colombo',
  'Galle',
  'Gampaha',
  'Hambantota',
  'Jaffna',
  'Kalutara',
  'Kandy',
  'Kegalle',
  'Kilinochchi',
  'Kurunegala',
  'Mannar',
  'Matale',
  'Matara',
  'Monaragala',
  'Mullaitivu',
  'Nuwara Eliya',
  'Polonnaruwa',
  'Puttalam',
  'Ratnapura',
  'Trincomalee',
  'Vavuniya',
];

export function buildWhatsAppUrl(message: string): string {
  const cleanNumber = env.whatsappNumber.replace(/\D/g, '');
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}
