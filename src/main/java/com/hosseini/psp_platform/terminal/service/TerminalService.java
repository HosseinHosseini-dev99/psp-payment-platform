package com.hosseini.psp_platform.terminal.service;

import com.hosseini.psp_platform.merchant.entity.Merchant;
import com.hosseini.psp_platform.merchant.enums.MerchantStatus;
import com.hosseini.psp_platform.merchant.repository.MerchantRepository;
import com.hosseini.psp_platform.terminal.dto.request.TerminalRequest;
import com.hosseini.psp_platform.terminal.dto.response.TerminalResponse;
import com.hosseini.psp_platform.terminal.entity.Terminal;
import com.hosseini.psp_platform.terminal.enums.TerminalStatus;
import com.hosseini.psp_platform.terminal.repository.TerminalRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class TerminalService  {
    private final TerminalRepository terminalRepository;
    private final MerchantRepository merchantRepository;

    public TerminalService(TerminalRepository terminalRepository, MerchantRepository merchantRepository) {
        this.terminalRepository = terminalRepository;
        this.merchantRepository = merchantRepository;
    }

    public TerminalResponse createTerminal(TerminalRequest request){
        if (terminalRepository.existsByTerminalNumber(request.terminalNumber())){
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Terminal number already exists");
        }
        if (terminalRepository.existsBySerialNumber(request.serialNumber())){
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Serial number already exists");
        }

        Merchant merchant = merchantRepository.findById(request.merchantId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Merchant not found"
                ));
        if (merchant.getStatus() != MerchantStatus.ACTIVE) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Only active merchants can receive terminals"
            );
        }
        Terminal terminal = new Terminal();

        terminal.setTerminalNumber(request.terminalNumber());
        terminal.setSerialNumber(request.serialNumber());
        terminal.setMerchant(merchant);

        Terminal savedTerminal = terminalRepository.save(terminal);
         return new TerminalResponse(
                 savedTerminal.getId(),
                 savedTerminal.getTerminalNumber(),
                 savedTerminal.getSerialNumber(),
                 savedTerminal.getMerchant().getId(),
                 savedTerminal.getStatus(),
                 savedTerminal.getCreatedAt()
         );
    }



    public List<TerminalResponse> getAllTerminals(){
        return terminalRepository.findAll()
                .stream()
                .map(terminal -> new TerminalResponse(
                        terminal.getId(),
                        terminal.getTerminalNumber(),
                        terminal.getSerialNumber(),
                        terminal.getMerchant().getId(),
                        terminal.getStatus(),
                        terminal.getCreatedAt()
                ))
                .toList();
    }


    public TerminalResponse getTerminalById(Long id){
        Terminal terminal = terminalRepository.findById(id)
                .orElseThrow(()-> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Terminal not found"
                ));
        return new TerminalResponse(
                terminal.getId(),
                terminal.getTerminalNumber(),
                terminal.getSerialNumber(),
                terminal.getMerchant().getId(),
                terminal.getStatus(),
                terminal.getCreatedAt()
        );
    }

}
