import React, { createContext, useContext, useEffect, useState } from 'react';
import { formatPrice, type CurrencyCode } from '../utils/formatters';

interface CurrencyContextValue {
  currency: CurrencyCode;
  setCurrency: (currency: CurrencyCode) => void;
  toggleCurrency: () => void;
  format: (priceLkr: number) => string;
}

const CurrencyContext = createContext<CurrencyContextValue | undefined>(
  undefined
);

const STORAGE_KEY = 'sapuu_currency_v1';

export const CurrencyProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [currency, setCurrencyState] = useState<CurrencyCode>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved === 'USD' ? 'USD' : 'LKR';
    } catch {
      return 'LKR';
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, currency);
    } catch {
      // Ignore storage errors
    }
  }, [currency]);

  const setCurrency = (next: CurrencyCode) => setCurrencyState(next);
  const toggleCurrency = () =>
    setCurrencyState((prev) => (prev === 'LKR' ? 'USD' : 'LKR'));
  const format = (priceLkr: number) => formatPrice(priceLkr, currency);

  return (
    <CurrencyContext.Provider
      value={{ currency, setCurrency, toggleCurrency, format }}
    >
      {children}
    </CurrencyContext.Provider>
  );
};

export function useCurrency() {
  const ctx = useContext(CurrencyContext);
  if (!ctx) {
    throw new Error('useCurrency must be used within CurrencyProvider');
  }
  return ctx;
}
