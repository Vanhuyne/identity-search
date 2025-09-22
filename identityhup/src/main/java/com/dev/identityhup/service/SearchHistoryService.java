package com.dev.identityhup.service;

import com.dev.identityhup.model.SearchHistory;
import lombok.RequiredArgsConstructor;
import org.springframework.cache.Cache;
import org.springframework.cache.CacheManager;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class SearchHistoryService {
    private final CacheManager cacheManager;

    private static final String CACHE_NAME = "userSearchHistory";
    private static final int MAX_RECENT_SEARCHES = 10;

    /**
     * get search history for a user
     * */
    public List<SearchHistory> getUserSearchHistory(String ipAddress) {
        Cache cache = cacheManager.getCache(CACHE_NAME);
        if (cache != null) {
            Cache.ValueWrapper wrapper = cache.get(ipAddress);
            if (wrapper != null) {
                @SuppressWarnings("unchecked")
                List<SearchHistory> history = (List<SearchHistory>) wrapper.get();
                return history != null ? history : new ArrayList<>();
            }
        }
        return new ArrayList<>();
    }

    /**
     * add search history for a user
     * */
    public SearchHistory saveSearch(String ipAddress, String query, Integer resultCount) {
        SearchHistory newSearch = new SearchHistory(query, resultCount, ipAddress);

        // Lấy history hiện tại
        List<SearchHistory> currentHistory = new ArrayList<>(getUserSearchHistory(ipAddress));

        // Thêm search mới vào đầu list
        currentHistory.add(0, newSearch);

        // Giữ chỉ 10 searches gần nhất
        List<SearchHistory> updatedHistory = currentHistory.stream()
                .limit(MAX_RECENT_SEARCHES)
                .collect(Collectors.toList());

        // Lưu lại vào cache
        Cache cache = cacheManager.getCache(CACHE_NAME);
        if (cache != null) {
            cache.put(ipAddress, updatedHistory);
        }

        return newSearch;
    }


}
