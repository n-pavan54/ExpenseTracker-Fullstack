
package com.example.expensetracker.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.expensetracker.model.ExpenseTracker;
import com.example.expensetracker.service.ExpenseTrackerService;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/expense")
public class ExpenseController {

    @Autowired
    private ExpenseTrackerService expenseTrackerService;

    @GetMapping("/getexpense/{expenseId}")
    public ExpenseTracker getExpense(@PathVariable Long expenseId) {
        return expenseTrackerService.getExpense(expenseId);
    }

    @GetMapping("/getexpense/cat/{category}")
    public List<ExpenseTracker> getExpense(@PathVariable String category) {
        return expenseTrackerService.getExpense(category);
    }

    @GetMapping("/getexpenses")
    public List<ExpenseTracker> getAllExpenses() {
        return expenseTrackerService.getAllExpenses();
    }

    @GetMapping("/hello")
    public String hello123() {
        return "Spring Boot is easy when you understand Core Java";
    }

    @DeleteMapping("/del/{expenseId}")
    public String deleteExpense(@PathVariable Long expenseId) {
        expenseTrackerService.deleteExpense(expenseId);
        return "Expense with ID " + expenseId + " deleted successfully";
    }

    @PutMapping("/update/{expenseId}")
    public ExpenseTracker updateExpense(
            @PathVariable Long expenseId,
            @RequestBody ExpenseTracker expenseTracker) {

        return expenseTrackerService.updateExpense(
                expenseTracker, expenseId);
    }

    @PostMapping("/create")
    public ExpenseTracker createExpense(
            @RequestBody ExpenseTracker expenseTracker) {

        System.out.println("Received Expense: " + expenseTracker.getTitle());

        return expenseTrackerService.createExpense(expenseTracker);
    }
}
