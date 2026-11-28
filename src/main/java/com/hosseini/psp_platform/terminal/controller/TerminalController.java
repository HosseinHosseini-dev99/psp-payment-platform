package com.hosseini.psp_platform.terminal.controller;

import com.hosseini.psp_platform.terminal.dto.request.TerminalRequest;
import com.hosseini.psp_platform.terminal.dto.response.TerminalResponse;
import com.hosseini.psp_platform.terminal.service.TerminalService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/terminals")
public class TerminalController {
    private final TerminalService terminalService;

    public TerminalController(TerminalService terminalService) {
        this.terminalService = terminalService;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public TerminalResponse createTerminal(@Valid @RequestBody TerminalRequest request) {
        return terminalService.createTerminal(request);
    }
    @GetMapping
    public List<TerminalResponse> getAllTerminals(){
        return terminalService.getAllTerminals();
    }

    @GetMapping("/{id}")
    public TerminalResponse getTerminalById(@PathVariable Long id){
        return terminalService.getTerminalById(id);
    }

}
