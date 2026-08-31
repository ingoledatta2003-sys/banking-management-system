package com.nit.banking.service;

import com.nit.banking.entity.Account;
import com.nit.banking.entity.AccountType;
import com.nit.banking.entity.Customer;
import com.nit.banking.entity.Transaction;
import com.nit.banking.repository.AccountRepository;
import com.nit.banking.repository.CustomerRepository;
import com.nit.banking.repository.TransactionRepository;
import jakarta.transaction.Transactional;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Service
public class AccountService {

    private final AccountRepository accountRepository;
    private final CustomerRepository customerRepository;
    private final TransactionRepository transactionRepository;

    public List<Account> getAllAccounts() {
        return accountRepository.findAll();
    }
    public AccountService(
            AccountRepository accountRepository,
            CustomerRepository customerRepository,
            TransactionRepository transactionRepository) {

        this.accountRepository = accountRepository;
        this.customerRepository = customerRepository;
        this.transactionRepository = transactionRepository;
    }

    @Transactional
    public Account createAccount(
            Long customerId,
            AccountType accountType,
            BigDecimal initialDeposit) {

        Customer customer = customerRepository.findById(customerId)
                .orElseThrow(() ->
                        new RuntimeException("Customer not found"));

        // Initial deposit cannot be negative
        if (initialDeposit == null) {
            initialDeposit = BigDecimal.ZERO;
        }

        if (initialDeposit.compareTo(BigDecimal.ZERO) < 0) {
            throw new RuntimeException(
                    "Initial deposit cannot be negative");
        }

        Account account = new Account();

        account.setAccountNumber(generateAccountNumber());
        account.setAccountType(accountType);

        // Set initial balance
        account.setBalance(initialDeposit);

        account.setStatus("ACTIVE");
        account.setCustomer(customer);

        // Save account first
        Account savedAccount =
                accountRepository.save(account);

        // Create initial deposit transaction
        if (initialDeposit.compareTo(BigDecimal.ZERO) > 0) {

            saveTransaction(
                    savedAccount,
                    "DEPOSIT",
                    initialDeposit,
                    initialDeposit,
                    "Initial deposit"
            );
        }

        return savedAccount;
    }
    

    private String generateAccountNumber() {

        return String.valueOf(
                Math.abs(UUID.randomUUID()
                        .getMostSignificantBits())
        ).substring(0, 10);
    }

    public Account getAccount(String accountNumber) {

        return accountRepository
                .findByAccountNumber(accountNumber)
                .orElseThrow(() ->
                        new RuntimeException("Account not found"));
    }

    @Transactional
    public Account deposit(String accountNumber,
                           BigDecimal amount) {

        validateAmount(amount);

        Account account = getAccount(accountNumber);

        checkActive(account);

        BigDecimal newBalance =
                account.getBalance().add(amount);

        account.setBalance(newBalance);

        Account savedAccount =
                accountRepository.save(account);

        saveTransaction(
                account,
                "DEPOSIT",
                amount,
                newBalance,
                "Cash deposit"
        );

        return savedAccount;
    }
    
    @Transactional
    public void deleteAccount(String accountNumber) {

        Account account = accountRepository
                .findByAccountNumber(accountNumber)
                .orElseThrow(() ->
                        new RuntimeException("Account not found"));

       

        // Delete the bank account
        accountRepository.delete(account);
    }
    
    @Transactional
    public void transfer(
            String fromAccountNumber,
            String toAccountNumber,
            BigDecimal amount) {

        validateAmount(amount);

        if (fromAccountNumber.equals(toAccountNumber)) {
            throw new RuntimeException(
                    "Cannot transfer to same account");
        }

        Account fromAccount =
                getAccount(fromAccountNumber);

        Account toAccount =
                getAccount(toAccountNumber);

        checkActive(fromAccount);
        checkActive(toAccount);

        if (fromAccount.getBalance().compareTo(amount) < 0) {
            throw new RuntimeException("Insufficient balance");
        }

        BigDecimal senderBalance =
                fromAccount.getBalance().subtract(amount);

        BigDecimal receiverBalance =
                toAccount.getBalance().add(amount);

        fromAccount.setBalance(senderBalance);
        toAccount.setBalance(receiverBalance);

        accountRepository.save(fromAccount);
        accountRepository.save(toAccount);

        saveTransaction(
                fromAccount,
                "TRANSFER_DEBIT",
                amount,
                senderBalance,
                "Money transferred to " + toAccountNumber
        );

        saveTransaction(
                toAccount,
                "TRANSFER_CREDIT",
                amount,
                receiverBalance,
                "Money received from " + fromAccountNumber
        );
    }

    @Transactional
    public Account withdraw(String accountNumber,
                            BigDecimal amount) {

        validateAmount(amount);

        Account account = getAccount(accountNumber);

        checkActive(account);

        if (account.getBalance().compareTo(amount) < 0) {
            throw new RuntimeException("Insufficient balance");
        }

        BigDecimal newBalance =
                account.getBalance().subtract(amount);

        account.setBalance(newBalance);

        Account savedAccount =
                accountRepository.save(account);

        saveTransaction(
                account,
                "WITHDRAW",
                amount,
                newBalance,
                "Cash withdrawal"
        );

        return savedAccount;
    }

    private void validateAmount(BigDecimal amount) {

        if (amount == null ||
                amount.compareTo(BigDecimal.ZERO) <= 0) {

            throw new RuntimeException(
                    "Amount must be greater than zero");
        }
    }

    private void checkActive(Account account) {

        if (!"ACTIVE".equals(account.getStatus())) {
            throw new RuntimeException("Account is not active");
        }
    }

    private void saveTransaction(
            Account account,
            String type,
            BigDecimal amount,
            BigDecimal balance,
            String description) {

        Transaction transaction = new Transaction();

        transaction.setAccount(account);
        transaction.setTransactionType(type);
        transaction.setAmount(amount);
        transaction.setBalanceAfterTransaction(balance);
        transaction.setDescription(description);
        transaction.setTransactionDate(LocalDateTime.now());

        transactionRepository.save(transaction);
    }
}