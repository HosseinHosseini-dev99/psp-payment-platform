package com.hosseini.psp_platform.merchant.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record MerchantRequest(

        @NotBlank(message = "Name is required")
        @Size(max = 150, message = "Name must not exceed 150 characters")
        String name,

        @NotBlank(message = "Business name is required")
        @Size(max = 200, message = "Business name must not exceed 200 characters")
        String businessName,

        @NotBlank(message = "National code is required")
        @Pattern(
                regexp = "^\\d{10}$",
                message = "National code must contain exactly 10 digits"
        )
        String nationalCode,

        @NotBlank(message = "Phone number is required")
        @Pattern(
                regexp = "^09\\d{9}$",
                message = "Phone number must be a valid Iranian mobile number"
        )
        String phoneNumber

) {
}
