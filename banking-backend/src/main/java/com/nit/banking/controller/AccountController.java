package com.nit.banking.controller;

import java.math.BigDecimal;
import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.nit.banking.entity.Account;
import com.nit.banking.entity.AccountType;
import com.nit.banking.service.AccountService;

@RestController
@RequestMapping("/api/accounts")
@CrossOrigin(origins = "http://localhost:3000")
public class AccountController {

    private final AccountService accountService;

    public AccountController(AccountService accountService) {
        this.accountService = accountService;
    }

    @PostMapping
    public Account createAccount(
            @RequestParam Long customerId,
            @RequestParam AccountType accountType,
            @RequestParam(defaultValue = "0") BigDecimal initialDeposit) {

        return accountService.createAccount(
                customerId,
                accountType,
                initialDeposit
        );
    }

    @GetMapping
    public List<Account> getAllAccounts() {
        return accountService.getAllAccounts();
    }

    @GetMapping("/{accountNumber}")
    public Account getAccount(
            @PathVariable String accountNumber) {

        return accountService.getAccount(accountNumber);
    }

    @PostMapping("/{accountNumber}/deposit")
    public Account deposit(
            @PathVariable String accountNumber,
            @RequestParam BigDecimal amount) {

        return accountService.deposit(
                accountNumber,
                amount
        );
    }

    @PostMapping("/{accountNumber}/withdraw")
    public Account withdraw(
            @PathVariable String accountNumber,
            @RequestParam BigDecimal amount) {

        return accountService.withdraw(
                accountNumber,
                amount
        );
    }

    @PostMapping("/transfer")
    public String transfer(
            @RequestParam String fromAccount,
            @RequestParam String toAccount,
            @RequestParam BigDecimal amount) {

        accountService.transfer(
                fromAccount,
                toAccount,
                amount
        );

        return "Transfer successful";
    }
    @DeleteMapping("/{accountNumber}")
    public ResponseEntity<?> deleteAccount(
            @PathVariable String accountNumber) {

        try {

            accountService.deleteAccount(accountNumber);

            return ResponseEntity.ok(
                    "Account deleted successfully"
            );

        } catch (RuntimeException e) {

            return ResponseEntity
                    .badRequest()
                    .body(e.getMessage());
        }
    }
}