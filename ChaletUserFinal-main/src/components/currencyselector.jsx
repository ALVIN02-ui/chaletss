import React, { useEffect, useState } from 'react';
export default function CurrencySelector({ basePrice }) {
  const [rates, setRates] = useState({});
  const [currency, setCurrency] = useState('KES');

  useEffect(() => {
    fetch('/api/currency/rates').then(r => r.json()).then(setRates);
  }, []);

  const convert = () => {
    if (currency === 'KES') return basePrice;
    return (basePrice * (rates[currency] || 1)).toFixed(2);
  };

  return (
    <div>
      <select value={currency} onChange={e=>setCurrency(e.target.value)}>
        <option value="KES">KES</option>
        <option value="USD">USD</option>
        <option value="EUR">EUR</option>
      </select>
      <span>{convert()} {currency}</span>
    </div>
  )
}
