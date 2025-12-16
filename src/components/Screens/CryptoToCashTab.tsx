import React, { useState } from 'react';
import Button from '../UI/Button';
import Dropdown from '../UI/Dropdown';
import CurrencySelector from '../UI/CurrencySelector';
import Image from 'next/image';

import ethIcon from '../../assets/images/ethIcon.png';  
import celoIcon from '../../assets/images/celoIcon.png'; 
import tonIcon from '../../assets/images/tonIcon.png';
import bnbIcon from '../../assets/images/bnbIcon.png';
import ngnFlag from '../../assets/images/ngrIcon.png';
import metamaskIcon from '../../assets/images/metamaskIcon.png';
import rainbowIcon from '../../assets/images/rainbowIcon.png';
import walletConnectIcon from '../../assets/images/wconnectIcon.png';
import otherWalletsIcon from '../../assets/images/Wallet.png';
import usdFlag from '../../assets/images/Wallet.png';
import eurFlag from '../../assets/images/Wallet.png';
import gbpFlag from '../../assets/images/Wallet.png';

interface Currency {
  code: string;
  name: string;
  image: any;
}

interface Wallet {
  name: string;
  image: any;
}

const CryptoToCashTab: React.FC = () => {
    const [payAmount, setPayAmount] = useState('1.00');
    const [payCurrency, setPayCurrency] = useState('ETH');
    const [receiveCurrency, setReceiveCurrency] = useState('NGN');
    const [payFrom, setPayFrom] = useState('');
    const [payTo, setPayTo] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    // Mock exchange rates
    const exchangeRates: { [key: string]: { [key: string]: number } } = {
        ETH: { NGN: 18500, USD: 2500, EUR: 2300, GBP: 2000 },
        'USDT-CELO': { NGN: 1500, USD: 1, EUR: 0.92, GBP: 0.79 },
        'USDT-TON': { NGN: 1500, USD: 1, EUR: 0.92, GBP: 0.79 },
        'USDT-BNB': { NGN: 1500, USD: 1, EUR: 0.92, GBP: 0.79 },
    };
  
    // Calculate receive amount based on pay amount and currencies
    const calculateReceiveAmount = (): string => {
        const amount = parseFloat(payAmount);
        if (!amount || amount <= 0) return '0.00';
        
        const rate = exchangeRates[payCurrency]?.[receiveCurrency] || 1;
        const converted = amount * rate;
        
        return converted.toLocaleString('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
        });
    };

    const cryptoCurrencies: Currency[] = [
        { code: 'ETH', name: 'Ethereum', image: ethIcon },
        { code: 'USDT-CELO', name: 'USDT - CELO', image: celoIcon },
        { code: 'USDT-TON', name: 'USDT - TON', image: tonIcon },
        { code: 'USDT-BNB', name: 'USDT - BNB', image: bnbIcon },
    ];

    const fiatCurrencies: Currency[] = [
        { code: 'NGN', name: 'Nigerian Naira', image: ngnFlag },
        { code: 'USD', name: 'US Dollar', image: usdFlag },
        { code: 'EUR', name: 'Euro', image: eurFlag },
        { code: 'GBP', name: 'British Pound', image: gbpFlag },
    ];

    const wallets: Wallet[] = [
        { name: 'Metamask', image: metamaskIcon },
        { name: 'Rainbow', image: rainbowIcon },
        { name: 'WalletConnect', image: walletConnectIcon },
        { name: 'Other Crypto Wallets (Binance, Coinbase, Bybit etc)', image: otherWalletsIcon },
    ];

    const banks: Wallet[] = [
        { name: 'Bank Transfer', image: otherWalletsIcon },
        { name: 'Debit/Credit Card', image: otherWalletsIcon },
    ];

    const handleConvert = () => {
        setError('');

        if (!payAmount || parseFloat(payAmount) <= 0) {
            setError('Please enter a valid amount');
            return;
        }

        if (!payFrom) {
            setError('Please select a payment source');
            return;
        }

        if (!payTo) {
            setError('Please select a payment destination');
            return;
        }

        setIsLoading(true);
        setTimeout(() => {
        setIsLoading(false);
        alert(`Converting ${payAmount} ${payCurrency} to ${receiveCurrency}`);
        }, 1500);
    };

    return (
        <div>
            <div className="space-y-6 mb-12">
                {error && (
                    <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 text-sm rounded-[20px]" role="alert">
                        {error}
                    </div>
                )}

                <div className="rounded-[30px] p-6 border border-[#E0E0E0]">
                    <label className="block text-base font-medium text-[#828282] mb-3">You pay</label>
                    <div className="flex items-center justify-between gap-4">
                        <input
                            type="number"
                            step="0.01"
                            value={payAmount}
                            onChange={(e) => setPayAmount(e.target.value)}
                            className="text-2xl font-semibold bg-transparent border-none outline-none w-full focus:ring-0"
                            placeholder="0.00"
                            aria-label="Amount to pay"
                        />
                        <CurrencySelector
                            value={payCurrency}
                            onChange={setPayCurrency}
                            currencies={cryptoCurrencies}
                        />
                    </div>
                </div>

                <div className="rounded-[30px] p-6 border border-[#E0E0E0]">
                    <label className="block text-base font-medium text-[#828282] mb-3">You receive</label>
                    <div className="flex items-center justify-between gap-4">
                        <div className="text-2xl font-semibold">
                            {calculateReceiveAmount()}
                        </div>
                        <CurrencySelector
                            value={receiveCurrency}
                            onChange={setReceiveCurrency}
                            currencies={fiatCurrencies}
                        />
                    </div>
                </div>

                <Dropdown
                    label="Pay from"
                    placeholder="Select an option"
                    options={wallets}
                    value={payFrom}
                    onChange={setPayFrom}
                    renderOption={(option) => (
                        <div className="flex items-center gap-3">
                        <Image src={option.image} alt={option.name} width={24} height={24} className="object-contain" />
                        <span className="font-medium">{option.name}</span>
                        </div>
                    )}
                    renderSelected={(value) => {
                        const selected = wallets.find(w => w.name === value);
                        return selected ? (
                        <div className="flex items-center gap-3">
                            <Image src={selected.image} alt={selected.name} width={24} height={24} className="object-contain" />
                            <span className="font-medium">{selected.name}</span>
                        </div>
                        ) : value;
                    }}
                />

                <Dropdown
                    label="Pay to"
                    placeholder="Select an option"
                    options={banks}
                    value={payTo}
                    onChange={setPayTo}
                    renderOption={(option) => (
                        <div className="flex items-center gap-3">
                        <Image src={option.image} alt={option.name} width={24} height={24} className="object-contain" />
                        <span className="font-medium">{option.name}</span>
                        </div>
                    )}
                    renderSelected={(value) => {
                        const selected = banks.find(w => w.name === value);
                        return selected ? (
                        <div className="flex items-center gap-3">
                            <Image src={selected.image} alt={selected.name} width={24} height={24} className="object-contain" />
                            <span className="font-medium">{selected.name}</span>
                        </div>
                        ) : value;
                    }}
                />
            </div>
        
            <Button
                variant="primary"
                onClick={handleConvert}
                disabled={isLoading}
            >
                {isLoading ? 'Converting...' : 'Convert now'}
            </Button>
        </div>
    );
};

export default CryptoToCashTab;