import { apiClient } from "../api/api";
import { WalletIdentity } from "../types";

export class WalletService  {
    static async getWalletIdentity(address: string): Promise<WalletIdentity[]> {
    try {
      console.log('Making API call to fetch wallet identity for:', address);
      const endpoint = `/wallet-identity/${address}`;
      console.log('API endpoint:', endpoint);
      
      const response = await apiClient.get(endpoint);
      console.log('API response status:', response.status);
      console.log('API response data:', response.data);
      
      return response.data;
    } catch (error: any) {
      console.error('Error fetching wallet identity:', error);
      console.error('Error details:', {
        message: error.message,
        status: error.response?.status,
        data: error.response?.data
      });
      throw error;
    }
  }

    // Utility method to validate Ethereum address format
    static isValidAddress(address: string): boolean {
        // Basic Ethereum address validation
        const ethAddressRegex = /^0x[a-fA-F0-9]{40}$/;
        const ensRegex = /^.*\.eth$/;
        
        const isValid = ethAddressRegex.test(address) || ensRegex.test(address);
        console.log(`Address validation: ${address} is ${isValid ? 'valid' : 'invalid'}`);
        return isValid;
  }
}