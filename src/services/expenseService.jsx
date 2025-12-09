import api from "./api";

export const getAllExpenses = () => {
  return api.get("/expenses");
};

export const createExpense = (expense) => {
  return api.post("/expenses", expense);
};

export const updateExpense = (id, expense) => {
  return api.put(`/expenses/${id}`, expense);
};

export const deleteExpense = (id) => {
  return api.delete(`/expenses/${id}`);
};
