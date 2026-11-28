package com.hosseini.psp_platform.system.api;

public record SystemInfoResponse(
        String applicationName,
        String version,
        String description,
        String status
) {
}
