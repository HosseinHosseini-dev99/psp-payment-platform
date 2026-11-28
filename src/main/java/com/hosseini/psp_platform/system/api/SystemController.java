package com.hosseini.psp_platform.system.api;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/system")
public class SystemController {
    @GetMapping("/info")
    public SystemInfoResponse getSystemInfo(){
        return new SystemInfoResponse(
                "PSP Payment Platform",
                "1.0.0",
                "Payment Service Provider Simulation",
                "RUNNING"
        );
    }
}
