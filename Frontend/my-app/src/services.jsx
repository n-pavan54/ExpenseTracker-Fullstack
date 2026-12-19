
import axios from "axios";

const API_URL = "http://localhost:9090/expense";

// CREATE EXPENSE
export const createExpense = (expense) => {
    return axios.post(`${API_URL}/create`, expense);
};

// GET ALL EXPENSES
export const getExpenses = () => {
    return axios.get(`${API_URL}/getexpenses`);
};

// DELETE EXPENSE
export const deleteExpense = (expenseId) => {
    return axios.delete(`${API_URL}/del/${expenseId}`);
};

// UPDATE EXPENSE
export const updateExpense = (expenseId, expense) => {
    return axios.put(`${API_URL}/update/${expenseId}`, expense);
};
