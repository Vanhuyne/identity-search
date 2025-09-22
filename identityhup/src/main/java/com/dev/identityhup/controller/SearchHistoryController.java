package com.dev.identityhup.controller;

import com.dev.identityhup.dto.SearchHistoryResponse;
import com.dev.identityhup.model.SearchHistory;
import com.dev.identityhup.model.WalletIdentity;
import com.dev.identityhup.service.SearchHistoryService;
import com.dev.identityhup.service.WalletIdentityService;
import com.dev.identityhup.util.IpAddressUtils;
import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/search-history")
@RequiredArgsConstructor
public class SearchHistoryController {
    private final SearchHistoryService searchHistoryService;
    private final WalletIdentityService walletIdentityService;

    // Get search history for current user by ip address
    @GetMapping()
    public ResponseEntity<List<SearchHistory>> getUserSearchHistory(HttpServletRequest request) {
        String ipAddress = IpAddressUtils.getClientIpAddress(request);
        List<SearchHistory> history = searchHistoryService.getUserSearchHistory(ipAddress);
        return ResponseEntity.ok(history);
    }

    // Get search suggestions based on past searches
    @GetMapping("/suggestions")
    public ResponseEntity<List<String>> getSearchSuggestions(HttpServletRequest request) {
        String ipAddress = IpAddressUtils.getClientIpAddress(request);
        List<SearchHistory> history = searchHistoryService.getUserSearchHistory(ipAddress);

        // Return simple list of unique wallet addresses
        List<String> suggestions = history.stream()
                .map(SearchHistory::getQueryInput)
                .distinct()
                .collect(java.util.stream.Collectors.toList());

        return ResponseEntity.ok(suggestions);
    }

    // Format wallet address for display (show first 6 and last 4 characters)
    private String formatWalletAddress(String address) {
        if (address == null || address.length() <= 10) {
            return address;
        }
        return address.substring(0, 6) + "..." + address.substring(address.length() - 4);
    }
}
