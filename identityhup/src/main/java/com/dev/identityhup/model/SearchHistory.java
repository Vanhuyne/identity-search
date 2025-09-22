package com.dev.identityhup.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.UUID;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class SearchHistory {
    private UUID id;
    private String queryInput;
    private Integer resultCount;
    private LocalDateTime searchTimestamp;
    private String ipAddress; // e.g., IP address or user identifier

    public SearchHistory(String query, Integer resultCount, String ipAddress) {
        this.id = UUID.randomUUID();
        this.queryInput = query;
        this.resultCount = resultCount;
        this.searchTimestamp = LocalDateTime.now();
        this.ipAddress = ipAddress;
    }
}
