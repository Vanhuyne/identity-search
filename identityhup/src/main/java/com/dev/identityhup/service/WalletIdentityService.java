package com.dev.identityhup.service;

import com.dev.identityhup.model.WalletIdentity;
import lombok.RequiredArgsConstructor;
import lombok.extern.log4j.Log4j;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.Collections;
import java.util.List;

import org.slf4j.Logger;

@Service
@RequiredArgsConstructor
public class WalletIdentityService {
    private static final Logger logger = LoggerFactory.getLogger(WalletIdentityService.class);

    private final RestTemplate restTemplate;

    @Value("${memoryproto.api.base-url}")
    private String baseUrl;

    @Value("${memoryproto.api.token}")
    private String bearerToken;

    // get wallet identity by wallet address
    public List<WalletIdentity> getWalletIdentities(String walletAddress) {
        if (walletAddress == null || walletAddress.trim().isEmpty()) {
            throw new IllegalArgumentException("Wallet address cannot be null or empty");
        }else {
            String url = baseUrl + "/identities/wallet/" + walletAddress.trim() + "?verified=true";

            // Set up headers
            HttpHeaders headers = new HttpHeaders();
            headers.set("Authorization", "Bearer " + bearerToken);
            headers.setContentType(MediaType.APPLICATION_JSON);
            headers.setAccept(Collections.singletonList(MediaType.APPLICATION_JSON));

            HttpEntity<String> entity = new HttpEntity<>(headers);
            logger.info("Fetching wallet identity for address: {}", walletAddress);

            ResponseEntity<WalletIdentity[]> response = restTemplate
                    .exchange(url, HttpMethod.GET, entity, WalletIdentity[].class);

            if (response.getStatusCode() == HttpStatus.OK && response.getBody() != null) {
                logger.info("Successfully fetched wallet identity for address: {}", walletAddress);
                return List.of(response.getBody());
            } else {
                logger.error("Failed to fetch wallet identity for address: {}. Status code: {}", walletAddress, response.getStatusCode());
                throw new RuntimeException("Failed to fetch wallet identity");
            }
        }
    }
}
