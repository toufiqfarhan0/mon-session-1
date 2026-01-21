'use client';

import { motion } from 'framer-motion';
import { useNetworkHealth, useBlockNumber } from '@/hooks/useWallet';

export function Header() {
    const { data: isHealthy, isLoading: healthLoading } = useNetworkHealth();
    const { data: blockNumber } = useBlockNumber();

    return (
        <motion.header
            className="fixed top-0 left-0 right-0 z-50"
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
        >
            <div className="glass-card mx-4 mt-4 px-6 py-4 flex items-center justify-between">
                {/* Logo */}
                <motion.div
                    className="flex items-center gap-3"
                    whileHover={{ scale: 1.02 }}
                >
                    <div className="relative">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center">
                            <svg
                                className="w-6 h-6 text-white"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M13 10V3L4 14h7v7l9-11h-7z"
                                />
                            </svg>
                        </div>
                        <motion.div
                            className="absolute inset-0 rounded-xl bg-purple-500"
                            initial={{ opacity: 0.5 }}
                            animate={{ opacity: 0, scale: 1.5 }}
                            transition={{ duration: 2, repeat: Infinity }}
                        />
                    </div>
                    <div>
                        <h1 className="text-xl font-bold bg-gradient-to-r from-purple-300 via-purple-200 to-indigo-300 bg-clip-text text-transparent">
                            Monad Explorer
                        </h1>
                        <p className="text-xs text-purple-400/70">Testnet Wallet Viewer</p>
                    </div>
                </motion.div>

                {/* Network Status */}
                <div className="flex items-center gap-4">
                    {/* Block Number */}
                    {blockNumber && (
                        <motion.div
                            className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-purple-900/30 border border-purple-700/30"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.3 }}
                        >
                            <svg className="w-4 h-4 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                            </svg>
                            <span className="text-sm text-purple-300 font-mono">
                                #{blockNumber.toString()}
                            </span>
                        </motion.div>
                    )}

                    {/* Network Status Indicator */}
                    <motion.div
                        className="flex items-center gap-2 px-3 py-1.5 rounded-lg"
                        style={{
                            background: healthLoading
                                ? 'rgba(234, 179, 8, 0.1)'
                                : isHealthy
                                    ? 'rgba(34, 197, 94, 0.1)'
                                    : 'rgba(239, 68, 68, 0.1)',
                            border: `1px solid ${healthLoading
                                    ? 'rgba(234, 179, 8, 0.3)'
                                    : isHealthy
                                        ? 'rgba(34, 197, 94, 0.3)'
                                        : 'rgba(239, 68, 68, 0.3)'
                                }`,
                        }}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 }}
                    >
                        <motion.div
                            className="w-2 h-2 rounded-full"
                            style={{
                                backgroundColor: healthLoading
                                    ? '#eab308'
                                    : isHealthy
                                        ? '#22c55e'
                                        : '#ef4444',
                            }}
                            animate={{
                                scale: [1, 1.2, 1],
                                opacity: [1, 0.7, 1],
                            }}
                            transition={{
                                duration: 2,
                                repeat: Infinity,
                                ease: 'easeInOut',
                            }}
                        />
                        <span className="text-sm" style={{
                            color: healthLoading
                                ? '#eab308'
                                : isHealthy
                                    ? '#22c55e'
                                    : '#ef4444',
                        }}>
                            {healthLoading ? 'Connecting...' : isHealthy ? 'Connected' : 'Offline'}
                        </span>
                    </motion.div>
                </div>
            </div>
        </motion.header>
    );
}
