'use client';

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { validateAddress } from '@/lib/monad';

interface WalletInputProps {
    onSubmit: (address: string) => void;
    isLoading?: boolean;
}

export function WalletInput({ onSubmit, isLoading }: WalletInputProps) {
    const [address, setAddress] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [isFocused, setIsFocused] = useState(false);

    const handleSubmit = useCallback((e: React.FormEvent) => {
        e.preventDefault();

        const trimmedAddress = address.trim();
        const validation = validateAddress(trimmedAddress);

        if (!validation.valid) {
            setError(validation.error || 'Invalid address');
            return;
        }

        setError(null);
        onSubmit(trimmedAddress);
    }, [address, onSubmit]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setAddress(e.target.value);
        if (error) setError(null);
    };

    const handlePaste = async () => {
        try {
            const text = await navigator.clipboard.readText();
            setAddress(text);
            setError(null);
        } catch (err) {
            console.error('Failed to read clipboard:', err);
        }
    };

    return (
        <motion.div
            className="w-full max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
        >
            <form onSubmit={handleSubmit}>
                <div className="relative">
                    {/* Glow effect */}
                    <motion.div
                        className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-600"
                        style={{ filter: 'blur(10px)' }}
                        animate={{
                            opacity: isFocused ? 0.5 : 0.2,
                        }}
                        transition={{ duration: 0.3 }}
                    />

                    {/* Input container */}
                    <div className="relative glass-card p-2">
                        <div className="flex flex-col sm:flex-row gap-2">
                            {/* Input field */}
                            <div className="relative flex-1">
                                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-purple-400">
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                                    </svg>
                                </div>
                                <input
                                    type="text"
                                    value={address}
                                    onChange={handleChange}
                                    onFocus={() => setIsFocused(true)}
                                    onBlur={() => setIsFocused(false)}
                                    placeholder="Enter wallet address (0x...)"
                                    className={`w-full bg-purple-950/30 border ${error
                                            ? 'border-red-500/50 focus:border-red-500'
                                            : 'border-purple-700/30 focus:border-purple-500'
                                        } rounded-xl py-4 pl-12 pr-12 text-white placeholder-purple-400/50 outline-none transition-all duration-300 font-mono text-sm sm:text-base`}
                                    spellCheck={false}
                                    autoComplete="off"
                                    autoCorrect="off"
                                    autoCapitalize="off"
                                />

                                {/* Paste button */}
                                <motion.button
                                    type="button"
                                    onClick={handlePaste}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-lg text-purple-400 hover:text-purple-300 hover:bg-purple-800/30 transition-colors"
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.95 }}
                                    title="Paste from clipboard"
                                >
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                                    </svg>
                                </motion.button>
                            </div>

                            {/* Submit button */}
                            <motion.button
                                type="submit"
                                disabled={isLoading || !address.trim()}
                                className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed min-w-[140px] flex items-center justify-center gap-2"
                                whileHover={{ scale: isLoading ? 1 : 1.02 }}
                                whileTap={{ scale: isLoading ? 1 : 0.98 }}
                            >
                                {isLoading ? (
                                    <>
                                        <motion.div
                                            className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                                            animate={{ rotate: 360 }}
                                            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                                        />
                                        <span>Loading...</span>
                                    </>
                                ) : (
                                    <>
                                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                        </svg>
                                        <span>Look Up</span>
                                    </>
                                )}
                            </motion.button>
                        </div>
                    </div>
                </div>
            </form>

            {/* Error message */}
            <AnimatePresence>
                {error && (
                    <motion.div
                        className="mt-3 flex items-center gap-2 text-red-400 text-sm"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                    >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span>{error}</span>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Helper text */}
            <motion.p
                className="mt-4 text-center text-purple-400/60 text-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
            >
                Enter any Monad testnet wallet address to view its balance and transaction history
            </motion.p>
        </motion.div>
    );
}
