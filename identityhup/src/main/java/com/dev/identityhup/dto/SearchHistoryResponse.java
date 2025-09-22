package com.dev.identityhup.dto;

import com.dev.identityhup.model.SearchHistory;
import com.dev.identityhup.model.WalletIdentity;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class SearchHistoryResponse {
    private List<WalletIdentity> walletIdentities;
    private SearchHistory searchHistory;
    private String message;
}
