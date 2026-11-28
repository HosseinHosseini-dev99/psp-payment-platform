package com.hosseini.psp_platform.transaction.dto.response;

import com.hosseini.psp_platform.transaction.enums.TransactionStatus;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public record TransactionResponse(
        Long id,
        String referenceNumber,
        String merchantOrderId,
        BigDecimal amount,
        String currency,
        Long merchantId,
        Long terminalId,
        TransactionStatus status,
        LocalDateTime createdAt,
        LocalDateTime updatedAt
) {
}
