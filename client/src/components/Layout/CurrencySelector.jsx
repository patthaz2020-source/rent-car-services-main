import { useState, useEffect } from 'react';
import { getCurrentCurrency, setCurrentCurrency } from '../../utils/currency';

const CurrencySelector = () => {
  const [currency, setCurrency] = useState(getCurrentCurrency());
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Update currency when localStorage changes (from other components)
    const handleStorageChange = () => {
      setCurrency(getCurrentCurrency());
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const currencies = [
    { code: 'LKR', label: 'LKR' },
    { code: 'USD', label: 'USD' },
    { code: 'EUR', label: 'EUR' },
    { code: 'GBP', label: 'GBP' },
  ];

  const handleCurrencyChange = (newCurrency) => {
    setCurrency(newCurrency);
    setCurrentCurrency(newCurrency);
    setIsOpen(false);
    // Trigger custom event to update all price displays
    window.dispatchEvent(new Event('currencyChanged'));
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-1 text-gray-700 hover:text-[#6A004F] transition-colors font-medium px-2 py-1 rounded"
      >
        <span>{currency}</span>
        <svg
          className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-10"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute right-0 mt-2 w-32 bg-white rounded-lg shadow-lg border border-gray-200 z-20">
            {currencies.map((curr) => (
              <button
                key={curr.code}
                onClick={() => handleCurrencyChange(curr.code)}
                className={`w-full text-left px-4 py-2 hover:bg-gray-100 transition-colors ${
                  currency === curr.code
                    ? 'bg-[#6A004F] text-white hover:bg-[#4A0035]'
                    : 'text-gray-700'
                } ${curr.code === currencies[0].code ? 'rounded-t-lg' : ''} ${
                  curr.code === currencies[currencies.length - 1].code ? 'rounded-b-lg' : ''
                }`}
              >
                {curr.label}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default CurrencySelector;

