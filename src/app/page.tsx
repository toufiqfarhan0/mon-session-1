'use client';

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AnimatedBackground,
  Header,
  WalletInput,
  BalanceDisplay,
  WalletCard,
  TransactionHistory,
  NetworkStats,
  Footer,
} from '@/components';
import { useWalletInfo } from '@/hooks/useWallet';

export default function Home() {
  const [searchedAddress, setSearchedAddress] = useState<string | null>(null);

  const {
    data: walletInfo,
    isLoading,
    isError,
    error,
    refetch,
  } = useWalletInfo(searchedAddress);

  const handleSearch = useCallback((address: string) => {
    setSearchedAddress(address);
  }, []);

  const handleReset = useCallback(() => {
    setSearchedAddress(null);
  }, []);

  return (
    <>
      <AnimatedBackground />
      <Header />

      <main className="min-h-screen pt-28 pb-8 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Hero Section */}
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-900/30 border border-purple-700/30 text-purple-300 text-sm mb-6"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
            >
              <motion.span
                className="w-2 h-2 rounded-full bg-purple-400"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              Monad Testnet
            </motion.div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4">
              <span className="bg-gradient-to-r from-purple-200 via-white to-purple-200 bg-clip-text text-transparent">
                Explore Monad
              </span>
              <br />
              <span className="bg-gradient-to-r from-purple-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
                Wallet Balances
              </span>
            </h1>

            <p className="text-purple-300/70 text-lg max-w-xl mx-auto">
              Enter any wallet address to instantly view balance, transaction count,
              and explore the Monad blockchain ecosystem.
            </p>
          </motion.div>

          {/* Search Input */}
          <div className="mb-12">
            <WalletInput
              onSubmit={handleSearch}
              isLoading={isLoading && !!searchedAddress}
            />
          </div>

          {/* Results Section */}
          <AnimatePresence mode="wait">
            {isError && searchedAddress && (
              <motion.div
                key="error"
                className="glass-card p-6 text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-red-500/20 flex items-center justify-center">
                  <svg className="w-8 h-8 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">Unable to Fetch Data</h3>
                <p className="text-purple-400/70 mb-4">
                  {error instanceof Error ? error.message : 'An error occurred while fetching wallet data'}
                </p>
                <div className="flex items-center justify-center gap-4">
                  <motion.button
                    onClick={() => refetch()}
                    className="btn-primary"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Try Again
                  </motion.button>
                  <motion.button
                    onClick={handleReset}
                    className="btn-secondary"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    New Search
                  </motion.button>
                </div>
              </motion.div>
            )}

            {walletInfo && !isError && (
              <motion.div
                key="results"
                className="space-y-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                {/* Back button */}
                <motion.button
                  onClick={handleReset}
                  className="flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors mb-4"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  whileHover={{ x: -5 }}
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                  </svg>
                  New Search
                </motion.button>

                {/* Balance Display */}
                <BalanceDisplay
                  balance={walletInfo.balance}
                  isLoading={isLoading}
                />

                {/* Two Column Layout for Cards */}
                <div className="grid md:grid-cols-2 gap-6">
                  <WalletCard
                    address={walletInfo.address}
                    transactionCount={walletInfo.transactionCount}
                  />
                  <TransactionHistory address={walletInfo.address} />
                </div>

                {/* Network Stats */}
                <NetworkStats />
              </motion.div>
            )}

            {!searchedAddress && !walletInfo && (
              <motion.div
                key="empty"
                className="space-y-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                {/* Features Section */}
                <div className="grid sm:grid-cols-3 gap-4 mt-8">
                  {[
                    {
                      icon: (
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                      ),
                      title: 'Instant Lookup',
                      description: 'Real-time balance fetching from Monad blockchain',
                    },
                    {
                      icon: (
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                      ),
                      title: 'Secure & Private',
                      description: 'No wallet connection required, view-only access',
                    },
                    {
                      icon: (
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
                        </svg>
                      ),
                      title: 'QR Generator',
                      description: 'Generate QR codes for easy wallet sharing',
                    },
                  ].map((feature, index) => (
                    <motion.div
                      key={feature.title}
                      className="glass-card glass-card-hover p-6 text-center"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                    >
                      <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-gradient-to-br from-purple-600 to-indigo-600 flex items-center justify-center text-white">
                        {feature.icon}
                      </div>
                      <h3 className="text-lg font-semibold text-white mb-2">
                        {feature.title}
                      </h3>
                      <p className="text-sm text-purple-400/70">
                        {feature.description}
                      </p>
                    </motion.div>
                  ))}
                </div>

                {/* Network Stats */}
                <NetworkStats />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      <Footer />
    </>
  );
}
