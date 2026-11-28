package com.hosseini.psp_platform.transaction.controller;

import com.hosseini.psp_platform.transaction.dto.request.TransactionRequest;
import com.hosseini.psp_platform.transaction.dto.response.TransactionResponse;
import com.hosseini.psp_platform.transaction.service.TransactionService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/transactions")
public class TransactionController {
    private final TransactionService transactionService;

    public TransactionController(TransactionService transactionService) {
        this.transactionService = transactionService;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public TransactionResponse createTransaction(@Valid @RequestBody TransactionRequest request){
        return transactionService.createTransaction(request);
    }


    @GetMapping
    public List<TransactionResponse> getAllTransactions(){
        return transactionService.getAllTransactions();
    }


    @GetMapping("/{id}")
    public TransactionResponse getTransactionById(@PathVariable Long id){
        return transactionService.getTransactionById(id);
    }
}
