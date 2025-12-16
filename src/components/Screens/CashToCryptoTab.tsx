import React, { useState } from 'react';
import Button from '../UI/Button';

interface CashToCryptoTabProps {
  label: string;
}

const CashToCryptoTab: React.FC<CashToCryptoTabProps> = ({ label }) => {
    const [email, setEmail] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const handleSubmit = () => {
        setError('');
        setSuccess('');

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (!email) {
            setError('Please enter your email address');
            return;
        }

        if (!emailRegex.test(email)) {
            setError('Please enter a valid email address');
            return;
        }

        setIsLoading(true);
        
        setTimeout(() => {
            setIsLoading(false);
            setSuccess('Thank you! We\'ll notify you when this is live.');
            setEmail('');
        }, 1500);
    };

    return (
        <div className="max-w-xl mx-auto text-center py-8">
            <h2 className="text-[32px] font-medium text-nova-green mb-4">
                Coming Soon!
            </h2>
            
            <p className="text-[#4F4F4F] text-[20px] mb-2">
                {label} is almost here.
            </p>
            <p className="text-[#4F4F4F] text-[20px] mb-8">
                Enter your email and we'll let you know the moment it's live.
            </p>

            {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 text-sm rounded-[20px] mb-6" role="alert">
                    {error}
                </div>
            )}

            {success && (
                <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 text-sm rounded-[20px] mb-6" role="alert">
                    {success}
                </div>
            )}

            <div className="mb-12">
                <label className="block text-left text-base font-medium text-nova-green mb-2">
                    Email
                </label>
                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 rounded-[30px] border border-[#E0E0E0] bg-white text-nova-green placeholder-[#828282] focus:outline-none"
                    placeholder="Enter your email"
                    aria-label="Email address"
                    onKeyPress={(e) => {
                        if (e.key === 'Enter') {
                            handleSubmit();
                        }
                    }}
                />
            </div>

            <Button
                variant="primary"
                onClick={handleSubmit}
                disabled={isLoading}
            >
                {isLoading ? 'Submitting...' : 'Update me'}
            </Button>
        </div>
    );
};

export default CashToCryptoTab;