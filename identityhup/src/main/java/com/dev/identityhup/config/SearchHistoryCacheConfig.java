package com.dev.identityhup.config;

import com.github.benmanes.caffeine.cache.Caffeine;
import org.springframework.cache.CacheManager;
import org.springframework.cache.caffeine.CaffeineCacheManager;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.Arrays;
import java.util.concurrent.TimeUnit;

@Configuration
public class SearchHistoryCacheConfig {
    @Bean
    public CacheManager searchHistoryCacheManager() {
        CaffeineCacheManager cacheManager = new CaffeineCacheManager();
        cacheManager.setCaffeine(caffeineCacheBuilder());
        cacheManager.setCacheNames(Arrays.asList("userSearchHistory"));
        return cacheManager;
    }
    private Caffeine<Object, Object> caffeineCacheBuilder() {
        return Caffeine.newBuilder()
                .initialCapacity(100)                   // Khởi tạo cho 100 users
                .maximumSize(10000)                     // Tối đa 10k users (tùy chỉnh theo nhu cầu)
                .expireAfterWrite(30, TimeUnit.DAYS)    // Tự động xóa sau 30 ngày
                .expireAfterAccess(7, TimeUnit.DAYS)    // Xóa nếu không truy cập trong 7 ngày
                .recordStats()                          // Theo dõi performance
                .removalListener((key, value, cause) -> {
                    System.out.println("Cache removed for user: " + key + ", reason: " + cause);
                    // Optional: Log để tracking
                });
    }
}
