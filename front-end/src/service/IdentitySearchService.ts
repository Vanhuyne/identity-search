import { IdentityService, IdentityType } from "./IdentityService";
import { WalletIdentity } from "../types";

export interface IdentitySearchResult {
  type: IdentityType;
  identifier: string;
  data: WalletIdentity[];
}

export class IdentitySearchService {
  static async searchIdentity(query: string): Promise<IdentitySearchResult> {
    query = query.trim().toLowerCase();
    
    // Remove @ if present in the query
    const cleanQuery = query.startsWith('@') ? query.substring(1) : query;
    
    const identityType = this.determineIdentityType(cleanQuery);
    let result: WalletIdentity[] = [];
    
    try {
      switch (identityType) {
        case IdentityType.WALLET:
          result = await IdentityService.getWalletIdentity(cleanQuery);
          break;
        case IdentityType.FARCASTER_USERNAME:
          result = await IdentityService.getFarcasterIdentityByUsername(cleanQuery);
          break;
        case IdentityType.FARCASTER_FID:
          // Extract numeric FID
          const fid = cleanQuery.replace(/\D/g, '');
          result = await IdentityService.getFarcasterIdentityByFid(fid);
          break;
        case IdentityType.TWITTER:
          result = await IdentityService.getTwitterIdentity(cleanQuery);
          break;
        case IdentityType.LENS:
          result = await IdentityService.getLensIdentity(cleanQuery);
          break;
        case IdentityType.ZORA:
          result = await IdentityService.getZoraIdentity(cleanQuery);
          break;
        default:
          throw new Error(`Unknown identity type for query: ${query}`);
      }
      
      return {
        type: identityType,
        identifier: cleanQuery,
        data: result
      };
    } catch (error) {
      console.error(`Error searching for identity with query "${cleanQuery}":`, error);
      throw error;
    }
  }

  static determineIdentityType(query: string): IdentityType {
    // Check for Ethereum address or ENS
    if (IdentityService.isValidEthereumAddress(query)) {
      return IdentityType.WALLET;
    }
    
    // Check for Farcaster FID (numeric ID)
    if (/^fid:?\s*\d+$/.test(query) || /^\d+$/.test(query)) {
      return IdentityType.FARCASTER_FID;
    }
    
    // Look for platform-specific patterns or prefixes
    if (query.includes('.lens') || query.startsWith('lens/')) {
      return IdentityType.LENS;
    }
    
    if (query.startsWith('fc/') || query.startsWith('farcaster/')) {
      return IdentityType.FARCASTER_USERNAME;
    }
    
    if (query.startsWith('tw/') || query.startsWith('twitter/')) {
      return IdentityType.TWITTER;
    }
    
    if (query.startsWith('zora/')) {
      return IdentityType.ZORA;
    }

    // Default to Farcaster username if no specific pattern is detected
    return IdentityType.FARCASTER_USERNAME;
  }
}