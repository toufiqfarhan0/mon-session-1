import { createPublicClient, http, formatEther, parseEther, isAddress } from 'viem';
import { defineChain } from 'viem';

// Monad Testnet Chain Configuration
export const monadTestnet = defineChain({
  id: 10143,
  name: 'Monad Testnet',
  nativeCurrency: {
    decimals: 18,
    name: 'Monad',
    symbol: 'MON',
  },
  rpcUrls: {
    default: {
      http: ['https://testnet-rpc.monad.xyz'],
    },
    public: {
      http: ['https://testnet-rpc.monad.xyz'],
    },
  },
  blockExplorers: {
    default: {
      name: 'Monad Explorer',
      url: 'https://testnet.monadexplorer.com',
    },
  },
  testnet: true,
});

// Create a public client for Monad
export const monadClient = createPublicClient({
  chain: monadTestnet,
  transport: http(),
});

// Types
export interface WalletBalance {
  wei: bigint;
  ether: string;
  formatted: string;
}

export interface Transaction {
  hash: string;
  from: string;
  to: string | null;
  value: string;
  timestamp: number;
  status: 'success' | 'pending' | 'failed';
  blockNumber: number | null;
}

export interface WalletInfo {
  address: string;
  balance: WalletBalance;
  transactionCount: number;
}

// Utility Functions

/**
 * Validate an Ethereum/Monad address
 */
export function validateAddress(address: string): { valid: boolean; error?: string } {
  if (!address) {
    return { valid: false, error: 'Address is required' };
  }
  
  if (!address.startsWith('0x')) {
    return { valid: false, error: 'Address must start with 0x' };
  }
  
  if (address.length !== 42) {
    return { valid: false, error: 'Address must be 42 characters long' };
  }
  
  if (!isAddress(address)) {
    return { valid: false, error: 'Invalid address format' };
  }
  
  return { valid: true };
}

/**
 * Format balance for display
 */
export function formatBalance(wei: bigint): WalletBalance {
  const ether = formatEther(wei);
  const etherNum = parseFloat(ether);
  
  let formatted: string;
  if (etherNum === 0) {
    formatted = '0';
  } else if (etherNum < 0.0001) {
    formatted = '< 0.0001';
  } else if (etherNum < 1) {
    formatted = etherNum.toFixed(6);
  } else if (etherNum < 1000) {
    formatted = etherNum.toFixed(4);
  } else if (etherNum < 1000000) {
    formatted = (etherNum / 1000).toFixed(2) + 'K';
  } else {
    formatted = (etherNum / 1000000).toFixed(2) + 'M';
  }
  
  return {
    wei,
    ether,
    formatted,
  };
}

/**
 * Get wallet balance from Monad
 */
export async function getWalletBalance(address: string): Promise<WalletBalance> {
  const validation = validateAddress(address);
  if (!validation.valid) {
    throw new Error(validation.error);
  }
  
  try {
    const balance = await monadClient.getBalance({
      address: address as `0x${string}`,
    });
    
    return formatBalance(balance);
  } catch (error) {
    console.error('Error fetching balance:', error);
    throw new Error('Failed to fetch balance from Monad network');
  }
}

/**
 * Get transaction count (nonce) for an address
 */
export async function getTransactionCount(address: string): Promise<number> {
  const validation = validateAddress(address);
  if (!validation.valid) {
    throw new Error(validation.error);
  }
  
  try {
    const count = await monadClient.getTransactionCount({
      address: address as `0x${string}`,
    });
    
    return count;
  } catch (error) {
    console.error('Error fetching transaction count:', error);
    throw new Error('Failed to fetch transaction count');
  }
}

/**
 * Get full wallet info
 */
export async function getWalletInfo(address: string): Promise<WalletInfo> {
  const [balance, transactionCount] = await Promise.all([
    getWalletBalance(address),
    getTransactionCount(address),
  ]);
  
  return {
    address,
    balance,
    transactionCount,
  };
}

/**
 * Get current block number
 */
export async function getCurrentBlockNumber(): Promise<bigint> {
  try {
    return await monadClient.getBlockNumber();
  } catch (error) {
    console.error('Error fetching block number:', error);
    throw new Error('Failed to fetch current block number');
  }
}

/**
 * Format address for display (truncate middle)
 */
export function formatAddress(address: string, startChars: number = 6, endChars: number = 4): string {
  if (!address || address.length < startChars + endChars) {
    return address;
  }
  return `${address.slice(0, startChars)}...${address.slice(-endChars)}`;
}

/**
 * Get explorer URL for address
 */
export function getExplorerUrl(address: string, type: 'address' | 'tx' = 'address'): string {
  return `${monadTestnet.blockExplorers.default.url}/${type}/${address}`;
}

/**
 * Check if the network is available
 */
export async function checkNetworkHealth(): Promise<boolean> {
  try {
    await monadClient.getBlockNumber();
    return true;
  } catch {
    return false;
  }
}
