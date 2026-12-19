
package com.example.expensetracker.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.expensetracker.model.ExpenseTracker;
import com.example.expensetracker.repo.ExpenseTrackerRepo;

@Service
public class ExpenseTrackerServiceImpl implements ExpenseTrackerService {

    @Autowired
    private ExpenseTrackerRepo expenseTrackerRepo;

    // CREATE EXPENSE
    @Override
    public ExpenseTracker createExpense(ExpenseTracker expenseTracker) {
        return expenseTrackerRepo.save(expenseTracker);
    }

    // GET ALL EXPENSES
    @Override
    public List<ExpenseTracker> getAllExpenses() {
        return expenseTrackerRepo.findAll();
    }

    // GET EXPENSE BY ID
    @Override
    public ExpenseTracker getExpense(Long expenseId) {
        return expenseTrackerRepo.findById(expenseId)
                .orElseThrow(() -> new RuntimeException("Expense not found"));
    }

    // GET EXPENSE BY CATEGORY
    @Override
    public List<ExpenseTracker> getExpense(String category) {
        return expenseTrackerRepo.findByCategory(category);
    }

    // UPDATE EXPENSE
    @Override
    public ExpenseTracker updateExpense(ExpenseTracker expenseTracker, Long expenseId) {

        ExpenseTracker dbExpenseTracker = getExpense(expenseId);

        dbExpenseTracker.setAmount(expenseTracker.getAmount());
        dbExpenseTracker.setCategory(expenseTracker.getCategory());
        dbExpenseTracker.setDescription(expenseTracker.getDescription());
        dbExpenseTracker.setExpenseDate(expenseTracker.getExpenseDate());
        dbExpenseTracker.setLocation(expenseTracker.getLocation());
        dbExpenseTracker.setMerchantName(expenseTracker.getMerchantName());
        dbExpenseTracker.setPaymentMode(expenseTracker.getPaymentMode());
        dbExpenseTracker.setTitle(expenseTracker.getTitle());

        return expenseTrackerRepo.save(dbExpenseTracker);
    }

    // DELETE EXPENSE
    @Override
    public void deleteExpense(Long expenseId) {
        expenseTrackerRepo.deleteById(expenseId);
    }
}
