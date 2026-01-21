'use client';

import { motion } from 'framer-motion';
import { formatAddress, getExplorerUrl } from '@/lib/monad';

interface Transaction {
    hash: string;
    type: 'sent' | 'received';
    value: string;
    timestamp: string;
    status: 'success' | 'pending' | 'failed';
}

interface TransactionHistoryProps {
    address: string;
}

// Since Monad testnet might not have a public transaction history API yet,
// we'll show a helpful placeholder with mock data for demonstration
const mockTransactions: Transaction[] = [
    {
        hash: '0x1234...abcd',
        type: 'received',
        value: '10.0',
        timestamp: '2 hours ago',
        status: 'success',
    },
    {
        hash: '0x5678...efgh',
        type: 'sent',
        value: '5.5',
        timestamp: '5 hours ago',
        status: 'success',
    },
    {
        hash: '0x9012...ijkl',
        type: 'received',
        value: '25.0',
        timestamp: '1 day ago',
        status: 'success',
    },
];

export function TransactionHistory({ address }: TransactionHistoryProps) {
    const containerVariants = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, x: -20 },
        show: { opacity: 1, x: 0 },
    };

    return (
        <motion.div
            className="glass-card p-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
        >
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center">
                        <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                        </svg>
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold text-white">Recent Activity</h3>
                        <p className="text-sm text-purple-400/70">Transaction Preview</p>
                    </div>
                </div>

                <motion.a
                    href={getExplorerUrl(address)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-purple-400 hover:text-purple-300 flex items-center gap-1 transition-colors"
                    whileHover={{ x: 3 }}
                >
                    View all
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                </motion.a>
            </div>

            {/* Transaction list */}
            <motion.div
                className="space-y-3"
                variants={containerVariants}
                initial="hidden"
                animate="show"
            >
                {mockTransactions.map((tx, index) => (
                    <motion.div
                        key={index}
                        className="flex items-center gap-4 p-4 rounded-xl bg-purple-950/30 border border-purple-800/20 hover:border-purple-700/40 transition-colors"
                        variants={itemVariants}
                    >
                        {/* Icon */}
                        <div
                            className={`w-10 h-10 rounded-full flex items-center justify-center ${tx.type === 'received'
                                    ? 'bg-green-500/20 text-green-400'
                                    : 'bg-orange-500/20 text-orange-400'
                                }`}
                        >
                            <svg
                                className="w-5 h-5"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d={
                                        tx.type === 'received'
                                            ? 'M19 14l-7 7m0 0l-7-7m7 7V3'
                                            : 'M5 10l7-7m0 0l7 7m-7-7v18'
                                    }
                                />
                            </svg>
                        </div>

                        {/* Details */}
                        <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                                <span className="font-medium text-white capitalize">
                                    {tx.type}
                                </span>
                                <span
                                    className={`px-2 py-0.5 rounded-full text-xs ${tx.status === 'success'
                                            ? 'bg-green-500/20 text-green-400'
                                            : tx.status === 'pending'
                                                ? 'bg-yellow-500/20 text-yellow-400'
                                                : 'bg-red-500/20 text-red-400'
                                        }`}
                                >
                                    {tx.status}
                                </span>
                            </div>
                            <div className="flex items-center gap-2 mt-1 text-sm text-purple-400/70">
                                <span className="font-mono">{tx.hash}</span>
                                <span>•</span>
                                <span>{tx.timestamp}</span>
                            </div>
                        </div>

                        {/* Amount */}
                        <div
                            className={`text-right font-medium ${tx.type === 'received' ? 'text-green-400' : 'text-orange-400'
                                }`}
                        >
                            <span>{tx.type === 'received' ? '+' : '-'}</span>
                            <span>{tx.value}</span>
                            <span className="ml-1 text-sm opacity-70">MON</span>
                        </div>
                    </motion.div>
                ))}
            </motion.div>

            {/* Note about mock data */}
            <motion.div
                className="mt-4 p-4 rounded-xl bg-purple-900/20 border border-purple-800/30"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
            >
                <div className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-purple-400 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <div>
                        <p className="text-sm text-purple-300">
                            <strong>Preview Mode:</strong> Transaction history shown above is for demonstration.
                        </p>
                        <p className="text-sm text-purple-400/70 mt-1">
                            Visit the <a href={getExplorerUrl(address)} target="_blank" rel="noopener noreferrer" className="text-purple-400 hover:text-purple-300 underline">Monad Explorer</a> to view actual transaction history for this address.
                        </p>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
}
