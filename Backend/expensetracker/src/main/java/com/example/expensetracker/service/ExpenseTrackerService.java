
package com.example.expensetracker.service;

import java.util.List;

import com.example.expensetracker.model.ExpenseTracker;

public interface ExpenseTrackerService {

    ExpenseTracker createExpense(ExpenseTracker expenseTracker);

    List<ExpenseTracker> getAllExpenses();

    ExpenseTracker getExpense(Long expenseId);

    List<ExpenseTracker> getExpense(String category);

    ExpenseTracker updateExpense(ExpenseTracker expenseTracker, Long expenseId);

    void deleteExpense(Long expenseId);
}
