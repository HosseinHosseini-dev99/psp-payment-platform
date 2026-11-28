package com.hosseini.psp_platform.transaction.repository;

import com.hosseini.psp_platform.transaction.entity.Transaction;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface TransactionRepository extends JpaRepository<Transaction, Long> {
    Optional<Transaction> findByMerchant_IdAndIdempotencyKey(Long merchantId, String idempotencyKey);
}
