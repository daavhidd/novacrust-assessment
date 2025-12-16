# Novacrust Assessment by David

A responsive web application for converting between cryptocurrencies, fiat currencies etc, done as an assessment for the frontend dev role for novacrust

## Pages Done (2 required)

- **Crypto to Cash**: Convert cryptocurrencies to cash
- **Cash to Crypto**: A coming soon page

## Tech Stack

- **Framework**: Next.js 14+ (React 18+)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: React Icons
- **UI Components**: Custom reusable components

## Setup Instructions

### Prerequisites

- Node.js 18.x or higher
- npm, yarn, or pnpm package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/daavhidd/novacrust-assessment.git
   cd novacrust-assessment
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

4. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000)


## Assumptions Made

### Data & API Integration

1. **Mock Data**: Currently uses static mock data for currencies, wallets, and conversion rates. In production, this would be replaced with:
   - Real-time exchange rate APIs (e.g., CoinGecko, CryptoCompare)
   - Blockchain wallet integrations
   - Payment processor APIs

2. **Conversion Rates**: Exchange rates are not calculated dynamically. The relationship between "You pay" and "You receive" amounts is currently independent.
