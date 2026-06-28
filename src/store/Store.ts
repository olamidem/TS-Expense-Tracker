import { create } from "zustand";
import type { ExpenseStore } from "./StoreType";

export const useStore = create<ExpenseStore>((set) => ({
  expenses: [],
  addExpense: (expense) =>
    set((state) => ({
      expenses: [...state.expenses, expense],
    })),

  removeExpense: (id: number) =>
    set((state) => ({
      expenses: [...state.expenses.filter((expense) => expense.id !== id)],
    })),
}));
