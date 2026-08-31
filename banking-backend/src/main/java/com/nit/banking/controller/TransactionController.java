
package com.nit.banking.controller;

import com.nit.banking.entity.Transaction;
import com.nit.banking.entity.Account;
import com.nit.banking.repository.TransactionRepository;
import com.nit.banking.repository.AccountRepository;
import com.nit.banking.service.AccountService;

import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/transactions")
@CrossOrigin(origins = "http://localhost:3000")
public class TransactionController {

    private final TransactionRepository transactionRepository;
    private final AccountService accountService;
    private final AccountRepository accountRepository;

    public TransactionController(
            TransactionRepository transactionRepository,
            AccountService accountService,
            AccountRepository accountRepository) {

        this.transactionRepository = transactionRepository;
        this.accountService = accountService;
        this.accountRepository = accountRepository;
    }

    // =====================================================
    // GET TRANSACTION HISTORY
    // =====================================================

    @GetMapping("/{accountNumber}")
    public List<Transaction> getTransactions(
            @PathVariable String accountNumber) {

        Account account =
                accountService.getAccount(accountNumber);

        return transactionRepository
                .findByAccountIdOrderByTransactionDateDesc(
                        account.getId());
    }

    // =====================================================
    // DEPOSIT
    // =====================================================

    @PostMapping("/deposit/{accountNumber}")
    public Transaction deposit(
            @PathVariable String accountNumber,
            @RequestParam BigDecimal amount) {

        if (amount == null ||
                amount.compareTo(BigDecimal.ZERO) <= 0) {

            throw new RuntimeException(
                    "Deposit amount must be greater than zero"
            );
        }

        // Find account
        Account account =
                accountService.getAccount(accountNumber);

        // Current balance
        BigDecimal currentBalance =
                account.getBalance() == null
                        ? BigDecimal.ZERO
                        : account.getBalance();

        // New balance
        BigDecimal newBalance =
                currentBalance.add(amount);

        // Update account
        account.setBalance(newBalance);

        // Save account directly
        accountRepository.save(account);

        // Create transaction
        Transaction transaction =
                new Transaction();

        transaction.setAccount(account);
        transaction.setTransactionType("DEPOSIT");
        transaction.setAmount(amount);
        transaction.setBalanceAfterTransaction(newBalance);
        transaction.setDescription("Initial deposit");
        transaction.setTransactionDate(
                LocalDateTime.now()
        );

        // Save transaction
        return transactionRepository.save(transaction);
    }
}
