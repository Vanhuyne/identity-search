import { useCallback, useState, useEffect } from "react";
import { WalletIdentity } from "../types";
import { IdentitySearchService } from "../service/IdentitySearchService";
import { IdentityType } from "../service/IdentityService";

export const useIdentity = (identifier: string | null) => {
  const [identity, setIdentity] = useState<WalletIdentity[]>([]);
  const [identityType, setIdentityType] = useState<IdentityType | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchIdentity = useCallback(async (query: string) => {
    setIsLoading(true);
    setError(null);

    try {
      const result = await IdentitySearchService.searchIdentity(query);
      setIdentity(result.data || []);
      setIdentityType(result.type);
      console.log('Fetched identity:', result.type);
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
    if (identifier) {
      fetchIdentity(identifier);
    }
  }, [identifier, fetchIdentity]);

  useEffect(() => {
    if (identifier) {
      fetchIdentity(identifier);
    } else {
      setIdentity([]);
      setIdentityType(null);
      setError(null);
      setIsLoading(false);
    }
  }, [identifier, fetchIdentity]);

  return { 
    identity,
    identityType,
    isLoading, 
    error,
    refetch
  };
};