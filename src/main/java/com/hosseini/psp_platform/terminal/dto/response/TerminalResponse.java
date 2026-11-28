package com.hosseini.psp_platform.terminal.dto.response;

import com.hosseini.psp_platform.terminal.enums.TerminalStatus;

import java.time.LocalDateTime;

public record TerminalResponse(
        Long id,
        String terminalNumber,
        String serialNumber,
        Long merchantId,
        TerminalStatus status,
        LocalDateTime createdAt
) {
}
