"use client"
import React, { useState } from 'react';
import CryptoToCashTab from '@/components/Screens/CryptoToCashTab';
import CashToCryptoTab from '@/components/Screens/CashToCryptoTab';
type TabType = 'crypto-to-cash' | 'cash-to-crypto' | 'crypto-to-fiat';

export default function CryptoConverter() {
  const [activeTab, setActiveTab] = useState<TabType>('crypto-to-cash');

  const tabs = [
    { id: 'crypto-to-cash' as TabType, label: 'Crypto to cash' },
    { id: 'cash-to-crypto' as TabType, label: 'Cash to crypto' },
    { id: 'crypto-to-fiat' as TabType, label: 'Crypto to fiat loan' },
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'crypto-to-cash':
        return <CryptoToCashTab />;

      case 'cash-to-crypto':
        return <CashToCryptoTab label="Cash to Crypto" />;

      case 'crypto-to-fiat':
        return <CashToCryptoTab label="Cash to Fiat Loan" />;

      default:
        return <CryptoToCashTab />;
    }
  };


  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-white border border-[#E0E0E0] rounded-[30px] p-8 md:p-12">
        <div className="flex gap-2 mb-8 bg-gray-100 rounded-full justify-center w-fit mx-auto" role="tablist">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-1.5 text-sm font-medium transition-all focus:outline-none rounded-full ${
                activeTab === tab.id
                  ? 'bg-nova-green text-[#F8FEFB]'
                  : 'bg-gray-100 text-[#828282] hover:bg-gray-200'
              }`}
              role="tab"
              aria-selected={activeTab === tab.id}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {renderTabContent()}
      </div>
    </div>
  );
}