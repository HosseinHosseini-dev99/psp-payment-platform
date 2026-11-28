package com.hosseini.psp_platform.merchant.controller;

import com.hosseini.psp_platform.merchant.dto.request.MerchantRequest;
import com.hosseini.psp_platform.merchant.dto.request.MerchantUpdateRequest;
import com.hosseini.psp_platform.merchant.dto.response.MerchantResponse;
import com.hosseini.psp_platform.merchant.service.MerchantService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/merchants")
public class MerchantController {
    private final MerchantService merchantService;

    public MerchantController(MerchantService merchantService) {
        this.merchantService = merchantService;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public MerchantResponse createMerchant(@Valid @RequestBody MerchantRequest request){
       return merchantService.createMerchant(request);
    }

    @GetMapping
    public List<MerchantResponse> getAllMerchants(){
        return merchantService.getAllMerchants();
    }

    @GetMapping("/{id}")
    public MerchantResponse getMerchantById(@PathVariable Long id){
        return merchantService.getMerchantById(id);
    }

    @PutMapping("/{id}")
    public MerchantResponse updateMerchant(@PathVariable Long id, @Valid @RequestBody MerchantUpdateRequest request){
        return merchantService.updateMerchant(id, request);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteMerchant(@PathVariable Long id){
        merchantService.deleteMerchant(id);
    }
}
