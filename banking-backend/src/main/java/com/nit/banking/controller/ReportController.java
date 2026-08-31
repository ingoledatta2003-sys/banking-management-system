
package com.nit.banking.controller;

import com.nit.banking.entity.Account;
import com.nit.banking.entity.Transaction;
import com.nit.banking.repository.TransactionRepository;
import com.nit.banking.service.AccountService;

import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;

@RestController
@RequestMapping("/api/reports")
@CrossOrigin(origins = "http://localhost:3000")
public class ReportController {

    private final TransactionRepository transactionRepository;
    private final AccountService accountService;

    public ReportController(
            TransactionRepository transactionRepository,
            AccountService accountService) {

        this.transactionRepository = transactionRepository;
        this.accountService = accountService;
    }

    @GetMapping("/{accountNumber}")
    public ReportResponse getReport(
            @PathVariable String accountNumber) {

        Account account =
                accountService.getAccount(accountNumber);

        List<Transaction> transactions =
                transactionRepository
                        .findByAccountIdOrderByTransactionDateDesc(
                                account.getId());

        return new ReportResponse(
                account.getAccountNumber(),
                account.getBalance(),
                account.getAccountType().toString(),
                account.getStatus(),
                transactions
        );
    }

    public static class ReportResponse {

        private String accountNumber;
        private BigDecimal balance;
        private String accountType;
        private String status;
        private List<Transaction> transactions;

        public ReportResponse(
                String accountNumber,
                BigDecimal balance,
                String accountType,
                String status,
                List<Transaction> transactions) {

            this.accountNumber = accountNumber;
            this.balance = balance;
            this.accountType = accountType;
            this.status = status;
            this.transactions = transactions;
        }

        public String getAccountNumber() {
            return accountNumber;
        }

        public BigDecimal getBalance() {
            return balance;
        }

        public String getAccountType() {
            return accountType;
        }

        public String getStatus() {
            return status;
        }

        public List<Transaction> getTransactions() {
            return transactions;
        }
    }
}
