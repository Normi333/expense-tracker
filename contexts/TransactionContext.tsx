import { Transaction, TransactionContextType } from '@/types/transaction';
import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';

const TransactionContext = createContext<TransactionContextType | undefined>(undefined);

const STORAGE_KEY = '@expense_tracker_transactions';

export function TransactionProvider({ children }: { children: ReactNode }) {
    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const [loading, setLoading] = useState(true);

    // Load transactions from AsyncStorage on app start
    useEffect(() => {
        loadTransactions();
    }, []);

    const loadTransactions = async () => {
        try {
            const stored = await AsyncStorage.getItem(STORAGE_KEY);
            if (stored) {
                const parsed = JSON.parse(stored);
                // Convert date strings back to Date objects
                const transactionsWithDates = parsed.map((t: any) => ({
                    ...t,
                    date: new Date(t.date),
                    createdAt: new Date(t.createdAt),
                }));
                setTransactions(transactionsWithDates);
            }
        } catch (error) {
            console.error('Error loading transactions:', error);
        } finally {
            setLoading(false);
        }
    };

    const saveTransactions = async (newTransactions: Transaction[]) => {
        try {
            await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newTransactions));
        } catch (error) {
            console.error('Error saving transactions:', error);
        }
    };

    const addTransaction = async (transactionData: Omit<Transaction, 'id' | 'createdAt'>) => {
        const newTransaction: Transaction = {
            ...transactionData,
            id: Date.now().toString() + Math.random().toString(36).substring(2, 11),
            createdAt: new Date(),
        };

        const updatedTransactions = [newTransaction, ...transactions];
        setTransactions(updatedTransactions);
        await saveTransactions(updatedTransactions);
    };

    const deleteTransaction = async (id: string) => {
        const updatedTransactions = transactions.filter(t => t.id !== id);
        setTransactions(updatedTransactions);
        await saveTransactions(updatedTransactions);
    };

    const getTotalForPeriod = (startDate: Date, endDate: Date, type?: 'income' | 'expense'): number => {
        return transactions
            .filter(t => t.date >= startDate && t.date <= endDate)
            .filter(t => !type || t.type === type)
            .reduce((sum, t) => sum + t.amount, 0);
    };

    const getTotalByCategory = (type?: 'income' | 'expense'): { [category: string]: number } => {
        return transactions
            .filter(t => !type || t.type === type)
            .reduce((acc, t) => {
                acc[t.category] = (acc[t.category] || 0) + t.amount;
                return acc;
            }, {} as { [category: string]: number });
    };

    const getIncomeForPeriod = (startDate: Date, endDate: Date): number => {
        return getTotalForPeriod(startDate, endDate, 'income');
    };

    const getExpensesForPeriod = (startDate: Date, endDate: Date): number => {
        return getTotalForPeriod(startDate, endDate, 'expense');
    };

    const getBalanceForPeriod = (startDate: Date, endDate: Date): number => {
        const income = getIncomeForPeriod(startDate, endDate);
        const expenses = getExpensesForPeriod(startDate, endDate);
        return income - expenses;
    };

    const value: TransactionContextType = {
        transactions,
        addTransaction,
        deleteTransaction,
        getTotalForPeriod,
        getTotalByCategory,
        getIncomeForPeriod,
        getExpensesForPeriod,
        getBalanceForPeriod,
        loading,
    };

    return (
        <TransactionContext.Provider value={value}>
            {children}
        </TransactionContext.Provider>
    );
}

export function useTransactions() {
    const context = useContext(TransactionContext);
    if (context === undefined) {
        throw new Error('useTransactions must be used within a TransactionProvider');
    }
    return context;
}