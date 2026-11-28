package com.hosseini.psp_platform.merchant.service;

import com.hosseini.psp_platform.merchant.dto.request.MerchantRequest;
import com.hosseini.psp_platform.merchant.dto.request.MerchantUpdateRequest;
import com.hosseini.psp_platform.merchant.dto.response.MerchantResponse;
import com.hosseini.psp_platform.merchant.entity.Merchant;
import com.hosseini.psp_platform.merchant.enums.MerchantStatus;
import com.hosseini.psp_platform.merchant.repository.MerchantRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class MerchantService {
    private final MerchantRepository merchantRepository;

    public MerchantService(MerchantRepository merchantRepository) {
        this.merchantRepository = merchantRepository;
    }

    public MerchantResponse createMerchant(MerchantRequest request) {
        if (merchantRepository.existsByNationalCode(request.nationalCode())) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Merchant with this national code already exists"
            );
        }

        Merchant merchant = new Merchant();

        merchant.setName(request.name());
        merchant.setBusinessName(request.businessName());
        merchant.setNationalCode(request.nationalCode());
        merchant.setPhoneNumber(request.phoneNumber());

        Merchant savedMerchant = merchantRepository.save(merchant);

        return new MerchantResponse(
                savedMerchant.getId(),
                savedMerchant.getName(),
                savedMerchant.getBusinessName(),
                savedMerchant.getPhoneNumber(),
                savedMerchant.getStatus(),
                savedMerchant.getCreatedAt()
        );
    }


    public List<MerchantResponse> getAllMerchants(){
        return merchantRepository.findAllByStatusNot(MerchantStatus.DELETED)
                .stream()
                .map(merchant -> new MerchantResponse(
                        merchant.getId(),
                        merchant.getName(),
                        merchant.getBusinessName(),
                        merchant.getPhoneNumber(),
                        merchant.getStatus(),
                        merchant.getCreatedAt()
                ))
                .toList();
    }


    public MerchantResponse getMerchantById(Long id){
        Merchant merchant = merchantRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Merchant not found with id: " + id
                ));
        return new MerchantResponse(
                merchant.getId(),
                merchant.getName(),
                merchant.getBusinessName(),
                merchant.getPhoneNumber(),
                merchant.getStatus(),
                merchant.getCreatedAt()
        );
    }



    public MerchantResponse updateMerchant(Long id, MerchantUpdateRequest request){
        Merchant merchant = merchantRepository.findById(id)
                .orElseThrow(()-> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Merchant not found with id: " + id
                ));
        merchant.setName(request.name());
        merchant.setBusinessName(request.businessName());
        merchant.setPhoneNumber(request.phoneNumber());

        Merchant updateMerchant = merchantRepository.save(merchant);

        return new MerchantResponse(
                updateMerchant.getId(),
                updateMerchant.getName(),
                updateMerchant.getBusinessName(),
                updateMerchant.getPhoneNumber(),
                updateMerchant.getStatus(),
                updateMerchant.getCreatedAt()
        );
    }


    public void deleteMerchant(Long id){
        Merchant merchant = merchantRepository.findById(id)
                .orElseThrow(()-> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Merchant not found with id: " + id
                ));
        merchant.setStatus(MerchantStatus.DELETED);
        merchantRepository.save(merchant);
    }
}
