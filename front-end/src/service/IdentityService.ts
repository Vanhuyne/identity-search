import { apiClient } from "../api/api";
import { WalletIdentity } from "../types";

export enum IdentityType {
  WALLET = 'wallet',
  FARCASTER_USERNAME = 'farcaster/username',
  FARCASTER_FID = 'farcaster/fid',
  TWITTER = 'twitter',
  LENS = 'lens',
  ZORA = 'zora'
}

export class IdentityService {
  static async getIdentity(type: IdentityType, identifier: string): Promise<WalletIdentity[]> {
    try {
      const endpoint = `/identities/${type}/${identifier}`;
      const response = await apiClient.get(endpoint);
      return response.data;
    } catch (error: any) {
      console.error(`Error fetching identity for ${type}/${identifier}:`, {
        message: error.message,
        status: error.response?.status
      });
      throw error;
    }
  }

  // Get identity by wallet address
  static async getWalletIdentity(address: string): Promise<WalletIdentity[]> {
    if (!this.isValidEthereumAddress(address)) {
      throw new Error(`Invalid Ethereum address format: ${address}`);
    }
    return this.getIdentity(IdentityType.WALLET, address);
  }

  // Get identity by Farcaster username
  static async getFarcasterIdentityByUsername(username: string): Promise<WalletIdentity[]> {
    return this.getIdentity(IdentityType.FARCASTER_USERNAME, username);
  }

  // Get identity by Farcaster FID
  static async getFarcasterIdentityByFid(fid: string): Promise<WalletIdentity[]> {
    return this.getIdentity(IdentityType.FARCASTER_FID, fid);
  }

  // Get identity by Twitter username
  static async getTwitterIdentity(username: string): Promise<WalletIdentity[]> {
    return this.getIdentity(IdentityType.TWITTER, username);
  }

  // Get identity by Lens username
  static async getLensIdentity(username: string): Promise<WalletIdentity[]> {
    return this.getIdentity(IdentityType.LENS, username);
  }

  // Get identity by Zora username
  static async getZoraIdentity(username: string): Promise<WalletIdentity[]> {
    return this.getIdentity(IdentityType.ZORA, username);
  }

  // Utility method to validate Ethereum address format
  static isValidEthereumAddress(address: string): boolean {
    const ethAddressRegex = /^0x[a-fA-F0-9]{40}$/;
    const ensRegex = /^.*\.eth$/;
    return ethAddressRegex.test(address) || ensRegex.test(address);
  }
}