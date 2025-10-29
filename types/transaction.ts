export interface Transaction {
  id: string;
  amount: number;
  description: string;
  category: string;
  type: "income" | "expense";
  date: Date;
  createdAt: Date;
}

export interface TransactionContextType {
  transactions: Transaction[];
  addTransaction: (
    transaction: Omit<Transaction, "id" | "createdAt">
  ) => Promise<void>;
  deleteTransaction: (id: string) => Promise<void>;
  getTotalForPeriod: (
    startDate: Date,
    endDate: Date,
    type?: "income" | "expense"
  ) => number;
  getTotalByCategory: (type?: "income" | "expense") => {
    [category: string]: number;
  };
  getIncomeForPeriod: (startDate: Date, endDate: Date) => number;
  getExpensesForPeriod: (startDate: Date, endDate: Date) => number;
  getBalanceForPeriod: (startDate: Date, endDate: Date) => number;
  loading: boolean;
}

export const EXPENSE_CATEGORIES = [
  "Food",
  "Transport",
  "Shopping",
  "Bills",
  "Entertainment",
  "Other",
] as const;

export const INCOME_CATEGORIES = [
  "Salary",
  "Freelance",
  "Business",
  "Investment",
  "Gift",
  "Other",
] as const;

export const CATEGORIES = [
  ...EXPENSE_CATEGORIES,
  ...INCOME_CATEGORIES,
] as const;
export type Category = (typeof CATEGORIES)[number];
