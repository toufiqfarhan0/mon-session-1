'use client';

import { useQuery } from '@tanstack/react-query';
import {
    getWalletBalance,
    getWalletInfo,
    getCurrentBlockNumber,
    checkNetworkHealth,
    validateAddress
} from '@/lib/monad';

/**
 * Hook to fetch wallet balance
 */
export function useWalletBalance(address: string | null) {
    return useQuery({
        queryKey: ['walletBalance', address],
        queryFn: () => getWalletBalance(address!),
        enabled: !!address && validateAddress(address).valid,
        refetchInterval: 15000, // Refetch every 15 seconds
        retry: 3,
    });
}

/**
 * Hook to fetch complete wallet info
 */
export function useWalletInfo(address: string | null) {
    return useQuery({
        queryKey: ['walletInfo', address],
        queryFn: () => getWalletInfo(address!),
        enabled: !!address && validateAddress(address).valid,
        refetchInterval: 15000,
        retry: 3,
    });
}

/**
 * Hook to fetch current block number
 */
export function useBlockNumber() {
    return useQuery({
        queryKey: ['blockNumber'],
        queryFn: getCurrentBlockNumber,
        refetchInterval: 5000, // Refetch every 5 seconds
    });
}

/**
 * Hook to check network health
 */
export function useNetworkHealth() {
    return useQuery({
        queryKey: ['networkHealth'],
        queryFn: checkNetworkHealth,
        refetchInterval: 30000, // Check every 30 seconds
    });
}
