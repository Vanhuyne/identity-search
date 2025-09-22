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


// call client 3000
@CrossOrigin(origins = "*")
@RestController
@RequiredArgsConstructor
@RequestMapping("/api/wallet-identity")
public class WalletIdentityController {
    private final WalletIdentityService walletIdentityService;
    private final SearchHistoryService searchHistoryService;

    @GetMapping("/{address}")
    public ResponseEntity<List<WalletIdentity>> getWalletIdentity(@PathVariable String address ,
                                                                  HttpServletRequest request) {
        String ipAddress = IpAddressUtils.getClientIpAddress(request);

        // Log the access in search history
        List<WalletIdentity> walletIdentities = walletIdentityService.getWalletIdentities(address);
        SearchHistory searchHistory = searchHistoryService.saveSearch(
                    ipAddress,
                    address,
                    walletIdentities.size()
            );
        return ResponseEntity.ok(walletIdentityService.getWalletIdentities(address));
    }

}
