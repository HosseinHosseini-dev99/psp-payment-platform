package com.hosseini.psp_platform.terminal.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;

public record TerminalRequest(
        @NotBlank(message = "Terminal number is required")
        @Size(max = 30, message = "Terminal number must not exceed 30 characters")
        String terminalNumber,
        @NotBlank(message = "Serial number is required")
        @Size(max = 100, message = "Serial number must not exceed 100 characters")
        String serialNumber,
        @NotNull(message = "Merchant ID is required")
        @Positive(message = "Merchant ID must be positive")
        Long merchantId
) {
}
