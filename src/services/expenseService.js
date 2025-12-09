import api from "./api";

// ✅ GET ALL EXPENSES
export const getAllExpenses = () => {
  return api.get("/expenses");
};

// ✅ CREATE EXPENSE
export const createExpense = (expense) => {
  return api.post("/expenses", expense);
};

// ✅ UPDATE EXPENSE
export const updateExpense = (id, expense) => {
  return api.put(`/expenses/${id}`, expense);
};

// ✅ DELETE EXPENSE
export const deleteExpense = (id) => {
  return api.delete(`/expenses/${id}`);
};

// ✅ FILTER BY MONTH
export const filterExpenses = (year, month) => {
  return api.get(`/expenses/filter?year=${year}&month=${month}`);
};
