
package com.example.expensetracker.repo;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.expensetracker.model.ExpenseTracker;

@Repository
public interface ExpenseTrackerRepo
        extends JpaRepository<ExpenseTracker, Long> {

    List<ExpenseTracker> findByCategory(String category);

}
