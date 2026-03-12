// Currency conversion rates (base currency: LKR)
const EXCHANGE_RATES = {
  LKR: 1,
  USD: 300,
  EUR: 330,
  GBP: 380,
};

// Currency symbols
const CURRENCY_SYMBOLS = {
  LKR: 'Rs.',
  USD: '$',
  EUR: '€',
  GBP: '£',
};

/**
 * Convert amount from LKR to target currency
 * @param {number} amountInLkr - Amount in LKR
 * @param {string} targetCurrency - Target currency code (LKR, USD, EUR, GBP)
 * @returns {number} Converted amount
 */
export const convertCurrency = (amountInLkr, targetCurrency = 'LKR') => {
  if (!amountInLkr || isNaN(amountInLkr)) return 0;
  const rate = EXCHANGE_RATES[targetCurrency] || 1;
  return amountInLkr / rate;
};

/**
 * Format money with currency symbol
 * @param {number} amountInLkr - Amount in LKR
 * @param {string} currency - Currency code (LKR, USD, EUR, GBP)
 * @returns {string} Formatted string with symbol and amount
 */
export const formatMoney = (amountInLkr, currency = 'LKR') => {
  const convertedAmount = convertCurrency(amountInLkr, currency);
  const symbol = CURRENCY_SYMBOLS[currency] || 'Rs.';
  
  // Format number with commas
  const formattedAmount = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(convertedAmount);
  
  return `${symbol}${formattedAmount}`;
};

/**
 * Get current currency from localStorage
 * @returns {string} Currency code
 */
export const getCurrentCurrency = () => {
  return localStorage.getItem('currency') || 'LKR';
};

/**
 * Set currency in localStorage
 * @param {string} currency - Currency code
 */
export const setCurrentCurrency = (currency) => {
  localStorage.setItem('currency', currency);
};

export { EXCHANGE_RATES, CURRENCY_SYMBOLS };

