export const env = {
  demoMode:
    import.meta.env.VITE_DEMO_MODE === undefined
      ? true
      : import.meta.env.VITE_DEMO_MODE !== 'false',
  apiBaseUrl:
    (import.meta.env.VITE_API_BASE_URL as string | undefined) ||
    'http://localhost:5000/api',
  whatsappNumber:
    (import.meta.env.VITE_WHATSAPP_NUMBER as string | undefined) ||
    '94770400789',
  usdExchangeRate: Number(import.meta.env.VITE_USD_EXCHANGE_RATE) || 300,
} as const;
