# 🚀 Monad Explorer - Web3 Wallet Viewer

A sleek, full-stack Web3 application built on the **Monad blockchain** using **Next.js 14**. Enter any wallet address to view token balances in a stunning, purple-themed interface with smooth animations.

![Monad Explorer](https://img.shields.io/badge/Monad-Testnet-purple)
![Next.js](https://img.shields.io/badge/Next.js-14-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-cyan)

## ✨ Features

- **🔍 Instant Balance Lookup** - Real-time balance fetching using Monad's RPC
- **💜 Stunning Purple UI** - Dark/purple color palette with neon accents
- **🎨 Smooth Animations** - Gradient transitions, hover effects, and micro-interactions
- **📱 Fully Responsive** - Optimized for mobile, tablet, and desktop
- **📋 Copy Address** - One-click copy to clipboard functionality
- **📱 QR Code Generator** - Generate QR codes for easy wallet sharing
- **📊 Transaction Preview** - Visual transaction history display
- **🔒 Secure** - No private key exposure, view-only access
- **⚡ Real-time Updates** - Auto-refreshing balance and block data
- **🌐 Network Status** - Live connection status and block number

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom purple theme
- **Web3**: Viem for blockchain interactions
- **State Management**: TanStack React Query
- **Animations**: Framer Motion
- **QR Generation**: qrcode.react

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd mon-session-1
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

## 📦 Project Structure

```
src/
├── app/
│   ├── globals.css      # Global styles with purple theme
│   ├── layout.tsx       # Root layout with providers
│   └── page.tsx         # Main page component
├── components/
│   ├── AnimatedBackground.tsx  # Animated gradient orbs
│   ├── Header.tsx              # App header with network status
│   ├── WalletInput.tsx         # Address input with validation
│   ├── BalanceDisplay.tsx      # Stunning balance display
│   ├── WalletCard.tsx          # Address card with copy/QR
│   ├── TransactionHistory.tsx  # Transaction preview
│   ├── NetworkStats.tsx        # Network information
│   ├── Footer.tsx              # App footer
│   └── index.ts                # Component exports
├── hooks/
│   └── useWallet.ts     # Custom React Query hooks
├── lib/
│   └── monad.ts         # Monad blockchain utilities
└── providers/
    └── QueryProvider.tsx # React Query provider
```

## 🔧 Configuration

### Monad Testnet Settings

The app is configured for Monad Testnet with the following defaults:

| Setting | Value |
|---------|-------|
| Chain ID | 10143 |
| RPC URL | https://testnet-rpc.monad.xyz |
| Currency | MON |
| Explorer | https://testnet.monadexplorer.com |

To modify network settings, edit `src/lib/monad.ts`.

## 🎨 Customization

### Theme Colors

The purple theme is defined in `src/app/globals.css`:

```css
:root {
  --purple-500: #8b5cf6;
  --purple-600: #7c3aed;
  --neon-purple: #bf7fff;
  --neon-pink: #ff6bef;
  /* ... more colors */
}
```

### Animations

Animations are powered by Framer Motion and CSS keyframes. Key animations:
- Background gradient pulse
- Floating particles
- Card hover effects
- Loading skeletons

## 🚢 Deployment

### Deploy to Vercel

1. Push your code to GitHub/GitLab/Bitbucket
2. Import your repository on [Vercel](https://vercel.com)
3. Vercel will auto-detect Next.js and configure the build
4. Click **Deploy**

Or use the Vercel CLI:

```bash
npm i -g vercel
vercel
```

### Environment Variables

No environment variables required for basic deployment. The app uses public Monad testnet RPC.

### Build for Production

```bash
npm run build
npm start
```

## 🔒 Security

- **No wallet connection required** - View-only functionality
- **No private keys** - Never asks for or stores private keys
- **Input validation** - All addresses are validated before queries
- **Error handling** - Graceful handling of network errors
- **XSS protected** - React's built-in XSS protection

## 📄 API Reference

### Monad Utilities (`src/lib/monad.ts`)

| Function | Description |
|----------|-------------|
| `validateAddress(address)` | Validates Ethereum/Monad address format |
| `getWalletBalance(address)` | Fetches balance from Monad network |
| `getWalletInfo(address)` | Fetches balance and transaction count |
| `formatBalance(wei)` | Formats wei to human-readable format |
| `formatAddress(address)` | Truncates address for display |
| `getExplorerUrl(address)` | Returns Monad explorer URL |

### React Hooks (`src/hooks/useWallet.ts`)

| Hook | Description |
|------|-------------|
| `useWalletBalance(address)` | Fetches and caches wallet balance |
| `useWalletInfo(address)` | Fetches complete wallet info |
| `useBlockNumber()` | Fetches current block number |
| `useNetworkHealth()` | Checks network connectivity |

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📝 License

MIT License - feel free to use this project for any purpose.

---

Built with 💜 for the Monad ecosystem
