package com.dev.identityhup.util;

import jakarta.servlet.http.HttpServletRequest;

public class IpAddressUtils {
    /**
     * Extracts the real client IP address from HttpServletRequest
     * Handles proxy headers like X-Forwarded-For and X-Real-IP
     *
     * @param request the HTTP servlet request
     * @return the client IP address
     */
    public static String getClientIpAddress(HttpServletRequest request) {
        if (request == null) {
            return "unknown";
        }

        // Check X-Forwarded-For header (used by most proxies)
        String xForwardedFor = request.getHeader("X-Forwarded-For");
        if (isValidIp(xForwardedFor)) {
            // Take the first IP in case of multiple proxies
            return xForwardedFor.split(",")[0].trim();
        }

        // Check X-Real-IP header (used by nginx)
        String xRealIp = request.getHeader("X-Real-IP");
        if (isValidIp(xRealIp)) {
            return xRealIp;
        }

        // Check X-Forwarded header
        String xForwarded = request.getHeader("X-Forwarded");
        if (isValidIp(xForwarded)) {
            return xForwarded;
        }

        // Check Forwarded-For header
        String forwardedFor = request.getHeader("Forwarded-For");
        if (isValidIp(forwardedFor)) {
            return forwardedFor;
        }

        // Check Forwarded header
        String forwarded = request.getHeader("Forwarded");
        if (isValidIp(forwarded)) {
            return forwarded;
        }

        // Fall back to remote address
        return request.getRemoteAddr();
    }

    /**
     * Validates if the IP address string is not null, empty, or "unknown"
     *
     * @param ip the IP address string to validate
     * @return true if valid, false otherwise
     */
    private static boolean isValidIp(String ip) {
        return ip != null &&
                !ip.isEmpty() &&
                !"unknown".equalsIgnoreCase(ip);
    }
}
