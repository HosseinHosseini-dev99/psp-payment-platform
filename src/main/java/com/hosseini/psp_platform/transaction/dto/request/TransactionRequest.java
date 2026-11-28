package com.hosseini.psp_platform.transaction.dto.request;

import jakarta.validation.constraints.*;

import java.math.BigDecimal;

public record TransactionRequest(
        @NotBlank(message = "Merchant order ID is required")
        @Size(max = 100)
        String merchantOrderId,

        @NotNull(message = "Amount is required")
        @DecimalMin(value = "0.01", message = "Amount must be greater than zero")
        @Digits(integer = 17, fraction = 2)
        BigDecimal amount,

        @NotBlank(message = "Currency is required")
        @Pattern(regexp = "^[A-Z]{3}$", message = "Currency must contain 3 uppercase letters")
        String currency,

        @NotNull(message = "Merchant ID is required")
        @Positive(message = "Merchant ID must be positive")
        Long merchantId,

        @NotNull(message = "Terminal ID is required")
        @Positive(message = "Terminal ID must be positive")
        Long terminalId,

        @NotBlank(message = "Idempotency key is required")
        @Size(max = 100)
        String idempotencyKey
) {

}
