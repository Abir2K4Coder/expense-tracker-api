package com.abirdey.expense_tracker_api.service;

import com.abirdey.expense_tracker_api.model.Category;
import com.abirdey.expense_tracker_api.model.Expense;
import com.abirdey.expense_tracker_api.repository.ExpenseRepository;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class ExpenseService {

    private final ExpenseRepository expenseRepository;
    private final CategoryService categoryService;

    public ExpenseService(ExpenseRepository expenseRepository, CategoryService categoryService) {
        this.expenseRepository = expenseRepository;
        this.categoryService = categoryService;
    }

    public List<Expense> getAllExpenses() {
        return expenseRepository.findAllByOrderByExpenseDateDesc();
    }

    public Expense getExpenseById(Long id) {
        return expenseRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Expense not found with id: " + id));
    }

    public Expense addExpense(Long categoryId, Expense expense) {
        Category category = categoryService.getCategoryById(categoryId);
        expense.setCategory(category);
        if (expense.getExpenseDate() == null) {
            expense.setExpenseDate(LocalDate.now());
        }
        return expenseRepository.save(expense);
    }

    public Expense updateExpense(Long id, Long categoryId, Expense updatedExpense) {
        Expense existing = getExpenseById(id);
        Category category = categoryService.getCategoryById(categoryId);

        existing.setTitle(updatedExpense.getTitle());
        existing.setAmount(updatedExpense.getAmount());
        existing.setExpenseDate(updatedExpense.getExpenseDate());
        existing.setNotes(updatedExpense.getNotes());
        existing.setCategory(category);

        return expenseRepository.save(existing);
    }

    public void deleteExpense(Long id) {
        Expense existing = getExpenseById(id);
        expenseRepository.delete(existing);
    }

    public List<Expense> getExpensesByCategory(Long categoryId) {
        return expenseRepository.findByCategoryIdOrderByExpenseDateDesc(categoryId);
    }

    public List<Expense> getExpensesByDateRange(LocalDate startDate, LocalDate endDate) {
        return expenseRepository.findByExpenseDateBetweenOrderByExpenseDateDesc(startDate, endDate);
    }

    public Map<String, Object> getMonthlySummary(int month, int year) {
        BigDecimal totalSpent = expenseRepository.getTotalExpenseByMonthAndYear(month, year);
        List<Category> categories = categoryService.getAllCategories();

        Map<String, Object> categoryBreakdown = new HashMap<>();
        for (Category cat : categories) {
            BigDecimal catSpent = expenseRepository.getTotalExpenseByCategoryAndMonth(cat.getId(), month, year);
            Map<String, Object> details = new HashMap<>();
            details.put("spent", catSpent);
            details.put("budget", cat.getMonthlyBudget());
            categoryBreakdown.put(cat.getName(), details);
        }

        Map<String, Object> summary = new HashMap<>();
        summary.put("month", month);
        summary.put("year", year);
        summary.put("totalSpent", totalSpent);
        summary.put("categories", categoryBreakdown);
        return summary;
    }
}