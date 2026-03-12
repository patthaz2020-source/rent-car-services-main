import { useState, useEffect } from 'react';
import { getCurrentCurrency } from '../utils/currency';

const useCurrency = () => {
  const [currency, setCurrency] = useState(getCurrentCurrency());

  useEffect(() => {
    const handleCurrencyChange = () => {
      setCurrency(getCurrentCurrency());
    };

    // Listen for custom currency change event
    window.addEventListener('currencyChanged', handleCurrencyChange);
    
    // Also listen for storage changes (in case changed in another tab)
    window.addEventListener('storage', handleCurrencyChange);

    return () => {
      window.removeEventListener('currencyChanged', handleCurrencyChange);
      window.removeEventListener('storage', handleCurrencyChange);
    };
  }, []);

  return currency;
};

export default useCurrency;

