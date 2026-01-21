'use client';

import { motion } from 'framer-motion';
import { WalletBalance } from '@/lib/monad';

interface BalanceDisplayProps {
    balance: WalletBalance;
    isLoading?: boolean;
}

export function BalanceDisplay({ balance, isLoading }: BalanceDisplayProps) {
    return (
        <motion.div
            className="relative"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
        >
            {/* Outer glow */}
            <motion.div
                className="absolute -inset-4 rounded-3xl"
                style={{
                    background: 'radial-gradient(50% 50% at 50% 50%, rgba(139, 92, 246, 0.2) 0%, transparent 100%)',
                    filter: 'blur(20px)',
                }}
                animate={{
                    scale: [1, 1.05, 1],
                    opacity: [0.5, 0.8, 0.5],
                }}
                transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                }}
            />

            <div className="relative glass-card p-8 text-center">
                {/* Label */}
                <motion.div
                    className="flex items-center justify-center gap-2 mb-4"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                >
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center">
                        <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                    </div>
                    <span className="text-purple-300 text-lg font-medium">Balance</span>
                </motion.div>

                {/* Balance value */}
                {isLoading ? (
                    <div className="h-16 w-48 mx-auto skeleton rounded-xl" />
                ) : (
                    <motion.div
                        className="flex items-baseline justify-center gap-3"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                    >
                        <h2 className="text-5xl sm:text-6xl font-bold bg-gradient-to-r from-purple-200 via-white to-purple-200 bg-clip-text text-transparent neon-text">
                            {balance.formatted}
                        </h2>
                        <motion.span
                            className="text-2xl sm:text-3xl font-bold text-purple-400"
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.4 }}
                        >
                            MON
                        </motion.span>
                    </motion.div>
                )}

                {/* Detailed balance */}
                {!isLoading && (
                    <motion.div
                        className="mt-6 pt-6 border-t border-purple-800/30"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                    >
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-sm">
                            <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-purple-900/20 border border-purple-800/30">
                                <span className="text-purple-400">Exact:</span>
                                <span className="font-mono text-purple-200">{parseFloat(balance.ether).toFixed(8)} MON</span>
                            </div>
                            <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-purple-900/20 border border-purple-800/30">
                                <span className="text-purple-400">Wei:</span>
                                <span className="font-mono text-purple-200 text-xs">{balance.wei.toString()}</span>
                            </div>
                        </div>
                    </motion.div>
                )}

                {/* Decorative elements */}
                <motion.div
                    className="absolute top-4 right-4 w-20 h-20 rounded-full opacity-20"
                    style={{
                        background: 'radial-gradient(circle, rgba(168, 85, 247, 0.5) 0%, transparent 70%)',
                    }}
                    animate={{
                        scale: [1, 1.2, 1],
                    }}
                    transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: 'easeInOut',
                    }}
                />
                <motion.div
                    className="absolute bottom-4 left-4 w-16 h-16 rounded-full opacity-20"
                    style={{
                        background: 'radial-gradient(circle, rgba(99, 102, 241, 0.5) 0%, transparent 70%)',
                    }}
                    animate={{
                        scale: [1.2, 1, 1.2],
                    }}
                    transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: 'easeInOut',
                    }}
                />
            </div>
        </motion.div>
    );
}
