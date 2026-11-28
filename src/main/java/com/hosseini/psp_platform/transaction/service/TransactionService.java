package com.hosseini.psp_platform.transaction.service;

import com.hosseini.psp_platform.merchant.entity.Merchant;
import com.hosseini.psp_platform.merchant.enums.MerchantStatus;
import com.hosseini.psp_platform.merchant.repository.MerchantRepository;
import com.hosseini.psp_platform.terminal.entity.Terminal;
import com.hosseini.psp_platform.terminal.enums.TerminalStatus;
import com.hosseini.psp_platform.terminal.repository.TerminalRepository;
import com.hosseini.psp_platform.transaction.dto.request.TransactionRequest;
import com.hosseini.psp_platform.transaction.dto.response.TransactionResponse;
import com.hosseini.psp_platform.transaction.entity.Transaction;
import com.hosseini.psp_platform.transaction.repository.TransactionRepository;
import org.springframework.http.HttpStatus;
import org.springframework.http.HttpStatusCode;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.Objects;
import java.util.UUID;

@Service
public class TransactionService {
    private final TransactionRepository transactionRepository;
    private final MerchantRepository merchantRepository;
    private final TerminalRepository terminalRepository;
    public TransactionService(TransactionRepository transactionRepository, MerchantRepository merchantRepository, TerminalRepository terminalRepository) {
        this.transactionRepository = transactionRepository;
        this.merchantRepository = merchantRepository;
        this.terminalRepository = terminalRepository;
    }
    @Transactional
    public TransactionResponse createTransaction(TransactionRequest request){
        // Check duplicate request
        var existingTransaction = transactionRepository.findByMerchant_IdAndIdempotencyKey(
                request.merchantId(),
                request.idempotencyKey()
        );
        if (existingTransaction.isPresent()){
            Transaction existing = existingTransaction.get();
            boolean sameRequest =
                    Objects.equals(existing.getMerchantOrderId(), request.merchantOrderId())
                    && existing.getAmount().compareTo(request.amount()) == 0
                    && Objects.equals(existing.getCurrency(), request.currency())
                    && Objects.equals(existing.getTerminal().getId(), request.terminalId());
            if (!sameRequest){
                throw new ResponseStatusException(
                        HttpStatus.CONFLICT,
                        "Idempotency key was already used with different request data"
                );
            }
            return toResponse(existing);

        }
        // Find merchant
        Merchant merchant = merchantRepository.findById(request.merchantId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Merchant not found"
                ));

        if (merchant.getStatus() != MerchantStatus.ACTIVE) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Merchant is not active"
            );
        }

        // Find terminal
        Terminal terminal = terminalRepository.findById(request.terminalId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Terminal not found"
                ));

        if (!terminal.getMerchant().getId().equals(merchant.getId())) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Terminal does not belong to this merchant"
            );
        }

        if (terminal.getStatus() != TerminalStatus.ACTIVE) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Terminal is not active"
            );
        }

        // Create transaction
        Transaction transaction = new Transaction();

        transaction.setReferenceNumber("PSP-" + UUID.randomUUID());
        transaction.setMerchantOrderId(request.merchantOrderId());
        transaction.setAmount(request.amount());
        transaction.setCurrency(request.currency());
        transaction.setMerchant(merchant);
        transaction.setTerminal(terminal);
        transaction.setIdempotencyKey(request.idempotencyKey());

        Transaction savedTransaction = transactionRepository.save(transaction);

        return toResponse(savedTransaction);
    }

    private TransactionResponse toResponse(Transaction transaction) {

        return new TransactionResponse(
                transaction.getId(),
                transaction.getReferenceNumber(),
                transaction.getMerchantOrderId(),
                transaction.getAmount(),
                transaction.getCurrency(),
                transaction.getMerchant().getId(),
                transaction.getTerminal().getId(),
                transaction.getStatus(),
                transaction.getCreatedAt(),
                transaction.getUpdatedAt()
        );
    }



    @Transactional(readOnly = true)
    public List<TransactionResponse> getAllTransactions(){
        return transactionRepository.findAll()
                .stream()
                .map(transaction -> toResponse(transaction))
                .toList();
    }

    @Transactional(readOnly = true)
    public TransactionResponse getTransactionById(Long id){
        Transaction transaction = transactionRepository.findById(id)
                .orElseThrow(()-> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Transaction not found"
                ));
        return toResponse(transaction);
    }
}
