package com.hosseini.psp_platform.merchant.dto.response;

import com.hosseini.psp_platform.merchant.enums.MerchantStatus;

import java.time.LocalDateTime;

public record MerchantResponse(
        Long id,
        String name,
        String businessName,
        String phoneNumber,
        MerchantStatus status,
        LocalDateTime createdAt
) {
}
