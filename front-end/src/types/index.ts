export interface SearchBoxProps {
  onSearch: (term: string) => void;
  isLoading?: boolean;
}

export interface SearchResultsProps {
  searchTerm: string;
  onClose: () => void;
  results: WalletIdentity[];
  isLoading: boolean;
  error: string | null;
}

export interface SearchResult {
  name: string;
  address: string;
  platforms: string[];
  avatar?: string;
}

export interface Social {
  followers?: number;
  following?: number;
  posts?: number;
  verified?: boolean;
  description?: string;
  location?: string;
  website?: string;
}

export interface WalletIdentity {
  id: string;
  platform: string;
  url: string;
  avatar: string;
  social: Social;
  username: string;
  sources: Source[];
}
export interface Source {
  name: string;
  platform: string;
  verified: boolean;
  lastUpdated?: string;
}

// Error handling
export interface ApiError {
  message: string;
  status?: number;
  timestamp?: string;
}

export interface SearchRequest {
    address: string;
}