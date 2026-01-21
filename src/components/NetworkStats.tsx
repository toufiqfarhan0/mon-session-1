'use client';

import { motion } from 'framer-motion';
import { useBlockNumber } from '@/hooks/useWallet';
import { monadTestnet } from '@/lib/monad';

export function NetworkStats() {
    const { data: blockNumber, isLoading } = useBlockNumber();

    const stats = [
        {
            label: 'Network',
            value: monadTestnet.name,
            icon: (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                </svg>
            ),
        },
        {
            label: 'Chain ID',
            value: monadTestnet.id.toString(),
            icon: (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                </svg>
            ),
        },
        {
            label: 'Currency',
            value: monadTestnet.nativeCurrency.symbol,
            icon: (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            ),
        },
        {
            label: 'Latest Block',
            value: isLoading ? '...' : blockNumber?.toString() || 'N/A',
            icon: (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
            ),
        },
    ];

    return (
        <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
        >
            {stats.map((stat, index) => (
                <motion.div
                    key={stat.label}
                    className="glass-card p-4 text-center"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.1 * index }}
                    whileHover={{ scale: 1.02 }}
                >
                    <div className="flex items-center justify-center gap-2 text-purple-400 mb-2">
                        {stat.icon}
                        <span className="text-sm">{stat.label}</span>
                    </div>
                    <div className="text-lg font-bold text-white font-mono">
                        {stat.label === 'Latest Block' && isLoading ? (
                            <div className="h-6 w-20 mx-auto skeleton rounded" />
                        ) : (
                            stat.value
                        )}
                    </div>
                </motion.div>
            ))}
        </motion.div>
    );
}
