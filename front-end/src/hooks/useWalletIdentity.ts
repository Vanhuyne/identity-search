import { useCallback, useState, useEffect } from "react";
import { WalletIdentity } from "../types";
import { WalletService } from "../service/WalletService";

export const useWalletIdentity = (address: string | null) => {
  const [identity, setIdentity] = useState<WalletIdentity[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchIdentity = useCallback(async (walletAddress: string) => {
    setIsLoading(true);
    setError(null);

    try {
      console.log('Fetching identity for:', walletAddress);
      const identities = await WalletService.getWalletIdentity(walletAddress);
      console.log('Fetched identities:', identities);
      setIdentity(identities || []);
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || err.message || 'Failed to fetch identity';
      setError(errorMessage);
      setIdentity([]);
      console.error('Identity fetch error:', err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const refetch = useCallback(() => {
    if (address) {
      fetchIdentity(address);
    }
  }, [address, fetchIdentity]);

  useEffect(() => {
    if (address) {
      fetchIdentity(address);
    } else {
      setIdentity([]);
      setError(null);
      setIsLoading(false);
    }
  }, [address, fetchIdentity]);

  return { 
    identity, 
    isLoading, 
    error,
    refetch
  };
};