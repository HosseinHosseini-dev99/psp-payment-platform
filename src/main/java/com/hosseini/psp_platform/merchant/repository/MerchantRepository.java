package com.hosseini.psp_platform.merchant.repository;

import com.hosseini.psp_platform.merchant.entity.Merchant;
import com.hosseini.psp_platform.merchant.enums.MerchantStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface MerchantRepository extends JpaRepository<Merchant, Long> {
    boolean existsByNationalCode(String nationalCode);
    // for show just not deleted merchants
    List<Merchant> findAllByStatusNot(MerchantStatus status);
}
