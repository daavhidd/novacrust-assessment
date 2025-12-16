import React, { useState } from 'react';
import { LuChevronDown, LuSearch } from "react-icons/lu";
import Image from 'next/image';

interface Currency {
  code: string;
  name: string;
  image: any;
}

interface CurrencySelectorProps {
  value: string;
  onChange: (value: string) => void;
  currencies: Currency[];
  disabled?: boolean;
}

const CurrencySelector: React.FC<CurrencySelectorProps> = ({ 
  value, 
  onChange, 
  currencies, 
  disabled 
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const selectedCurrency = currencies.find(c => c.code === value);

  const filteredCurrencies = currencies.filter(currency => 
    currency.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
    currency.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => !disabled && setIsOpen(!isOpen)}
        disabled={disabled}
        className="flex items-center text-sm font-medium text-nova-green gap-1.5 px-4 py-1.5 bg-[#F7F7F7] border border-[#E0E0E0] rounded-[20px] hover:bg-gray-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        {selectedCurrency && (
          <Image src={selectedCurrency.image} alt={selectedCurrency.name} width={20} height={20} className="object-contain" />
        )}
        <span>{value}</span>
        {!disabled && <LuChevronDown className="w-4 h-4 text-nova-green" />}
      </button>

      {isOpen && !disabled && (
        <>
          <div 
            className="fixed inset-0 z-10" 
            onClick={() => {
              setIsOpen(false);
              setSearchTerm('');
            }}
            aria-hidden="true"
          />
          <div className="absolute p-3 space-y-2 z-20 right-0 mt-2 bg-white rounded-[20px] border border-[#E0E0E0] min-w-65">
            <div className="relative">
              <LuSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-sm text-[#828282]" />
              <input
                type="text"
                placeholder="Search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-1.5 text-sm border border-[#E0E0E0] rounded-[20px] focus:outline-none"
                aria-label="Search currencies"
              />
            </div>
            <div className="max-h-64 overflow-y-auto" role="listbox">
              {filteredCurrencies.map((currency) => (
                <button
                  key={currency.code}
                  type="button"
                  onClick={() => {
                    onChange(currency.code);
                    setIsOpen(false);
                    setSearchTerm('');
                  }}
                  className="w-full text-sm font-medium text-nova-green rounded-xl px-4 py-2 text-left hover:bg-[#F5F5F5] transition-colors flex items-center gap-2 focus:outline-none focus:bg-gray-100"
                  role="option"
                  aria-selected={value === currency.code}
                >
                  <Image src={currency.image} alt={currency.name} width={20} height={20} className="object-contain" />
                  <span>{currency.code}</span>
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default CurrencySelector;