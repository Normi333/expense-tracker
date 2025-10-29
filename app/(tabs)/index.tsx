import DashboardCard from '@/components/DashboardCard';
import ExpenseChart from '@/components/ExpenseChart';
import FloatingActionButton from '@/components/FloatingActionButton';
import Header from '@/components/Header';
import { useTheme } from '@/contexts/ThemeContext';
import { useTransactions } from '@/contexts/TransactionContext';
import { getCategoryColor, getCategoryIcon } from '@/utils/categoryIcons';
import { formatCurrency, formatDate, getEndOfMonth, getStartOfMonth } from '@/utils/dateUtils';
import { responsiveFontSize, responsiveMargin, responsivePadding, scale } from '@/utils/responsive';
import React from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function HomeScreen() {
  const { theme } = useTheme();
  const { transactions, getIncomeForPeriod, getExpensesForPeriod, getBalanceForPeriod, getTotalByCategory, deleteTransaction, loading } = useTransactions();

  // Calculate current month totals
  const now = new Date();
  const startOfMonth = getStartOfMonth(now);
  const endOfMonth = getEndOfMonth(now);

  const monthlyIncome = getIncomeForPeriod(startOfMonth, endOfMonth);
  const monthlyExpenses = getExpensesForPeriod(startOfMonth, endOfMonth);
  const monthlyBalance = getBalanceForPeriod(startOfMonth, endOfMonth);

  // Get recent transactions (last 5)
  const recentTransactions = transactions.slice(0, 5);

  // Get expense categories for chart (only expenses)
  const expenseCategoryTotals = getTotalByCategory('expense');
  const expenseCategories = ['Food', 'Transport', 'Shopping', 'Bills', 'Entertainment', 'Other'].map(name => {
    const amount = expenseCategoryTotals[name] || 0;
    const percentage = monthlyExpenses > 0 ? (amount / monthlyExpenses) * 100 : 0;
    return { name, amount, percentage };
  }).filter(cat => cat.amount > 0).sort((a, b) => b.amount - a.amount);

  const handleDeleteTransaction = (id: string, description: string) => {
    Alert.alert(
      'Delete Transaction',
      `Are you sure you want to delete "${description}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => deleteTransaction(id)
        }
      ]
    );
  };

  if (loading) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: theme.background }]}>
        <Text style={[styles.loadingText, { color: theme.textSecondary }]}>Loading...</Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <Header
          title="Dashboard"
          subtitle="Track your finances and monitor spending"
          icon="📊"
        />

        {/* Dashboard Cards */}
        <View style={styles.dashboardContainer}>
          {/* Income and Expenses Row */}
          <View style={styles.cardsRow}>
            <DashboardCard
              title="Income"
              value={monthlyIncome}
              icon="💰"
              type="income"
              subtitle="This month"
            />
            <DashboardCard
              title="Expenses"
              value={monthlyExpenses}
              icon="💸"
              type="expense"
              subtitle="This month"
            />
          </View>

          {/* Balance Card Row */}
          <View style={styles.balanceRow}>
            <DashboardCard
              title="Net Balance"
              value={monthlyBalance}
              icon="⚖️"
              type="balance"
              subtitle="Income - Expenses"
            />
          </View>
        </View>

        {/* Expense Chart */}
        {expenseCategories.length > 0 && (
          <View style={styles.chartContainer}>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>Expense Breakdown</Text>
            <ExpenseChart
              categories={expenseCategories}
              chartType="pie"
            />
          </View>
        )}

        {/* Recent Transactions */}
        <View style={styles.recentContainer}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>Recent Transactions</Text>
          {recentTransactions.length === 0 ? (
            <View style={[styles.emptyState, { backgroundColor: theme.card, borderColor: theme.border }]}>
              <Text style={styles.emptyIcon}>💳</Text>
              <Text style={[styles.emptyTitle, { color: theme.textSecondary }]}>No transactions yet</Text>
              <Text style={[styles.emptyDescription, { color: theme.textTertiary }]}>Tap the + button to add your first transaction!</Text>
            </View>
          ) : (
            <View style={styles.transactionsList}>
              {recentTransactions.map((transaction) => (
                <TouchableOpacity
                  key={transaction.id}
                  style={[styles.transactionItem, { backgroundColor: theme.card, borderColor: theme.border }]}
                  onLongPress={() => handleDeleteTransaction(transaction.id, transaction.description)}
                >
                  {/* Transaction Type & Category Icon */}
                  <View style={styles.transactionLeft}>
                    <View
                      style={[
                        styles.categoryIconContainer,
                        {
                          backgroundColor: getCategoryColor(transaction.category) + '20'
                        }
                      ]}
                    >
                      <Text style={styles.categoryIcon}>
                        {getCategoryIcon(transaction.category)}
                      </Text>
                    </View>

                    <View style={styles.transactionInfo}>
                      <Text style={[styles.transactionDescription, { color: theme.text }]}>
                        {transaction.description}
                      </Text>
                      <Text style={[styles.transactionCategory, { color: theme.textSecondary }]}>
                        {transaction.category} • {transaction.type}
                      </Text>
                      <Text style={[styles.transactionDate, { color: theme.textTertiary }]}>
                        {formatDate(transaction.date)}
                      </Text>
                    </View>
                  </View>

                  {/* Amount */}
                  <Text
                    style={[
                      styles.transactionAmount,
                      {
                        color: transaction.type === 'income' ? theme.success : theme.danger
                      }
                    ]}
                  >
                    {transaction.type === 'income' ? '+' : '-'}{formatCurrency(transaction.amount)}
                  </Text>
                </TouchableOpacity>
              ))}
              {transactions.length > 5 && (
                <Text style={[styles.moreText, { color: theme.textTertiary }]}>
                  And {transactions.length - 5} more transactions...
                </Text>
              )}
            </View>
          )}
        </View>

        {/* Bottom Spacing for FAB */}
        <View style={styles.bottomSpacing} />
      </ScrollView>

      {/* Floating Action Button */}
      <FloatingActionButton />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: responsiveFontSize.lg,
  },
  scrollView: {
    flex: 1,
  },

  dashboardContainer: {
    paddingHorizontal: responsivePadding.md,
    paddingVertical: responsivePadding.md,
    gap: responsiveMargin.md,
  },
  cardsRow: {
    flexDirection: 'row',
    gap: responsiveMargin.sm,
  },
  balanceRow: {
    flexDirection: 'row',
  },
  chartContainer: {
    paddingHorizontal: responsivePadding.lg,
    paddingVertical: responsivePadding.md,
  },
  sectionTitle: {
    fontSize: responsiveFontSize.xl,
    fontWeight: 'bold',
    marginBottom: responsiveMargin.md,
  },
  recentContainer: {
    paddingHorizontal: responsivePadding.lg,
    paddingVertical: responsivePadding.md,
  },
  emptyState: {
    borderRadius: scale(16),
    padding: responsivePadding.xl,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
    borderWidth: 1,
  },
  emptyIcon: {
    fontSize: responsiveFontSize.xxxl,
    marginBottom: responsiveMargin.sm,
  },
  emptyTitle: {
    fontSize: responsiveFontSize.md,
    fontWeight: '600',
    textAlign: 'center',
  },
  emptyDescription: {
    fontSize: responsiveFontSize.sm,
    textAlign: 'center',
    marginTop: responsiveMargin.xs,
  },
  transactionsList: {
    gap: responsiveMargin.sm,
  },
  transactionItem: {
    borderRadius: scale(12),
    padding: responsivePadding.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  transactionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  categoryIconContainer: {
    width: scale(48),
    height: scale(48),
    borderRadius: scale(24),
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: responsiveMargin.md,
  },
  categoryIcon: {
    fontSize: responsiveFontSize.xl,
  },
  transactionInfo: {
    flex: 1,
  },
  transactionDescription: {
    fontWeight: '600',
    fontSize: responsiveFontSize.md,
  },
  transactionCategory: {
    fontSize: responsiveFontSize.sm,
    marginTop: responsiveMargin.xs / 2,
  },
  transactionDate: {
    fontSize: responsiveFontSize.xs,
    marginTop: responsiveMargin.xs / 2,
  },
  transactionAmount: {
    fontWeight: 'bold',
    fontSize: responsiveFontSize.lg,
  },
  moreText: {
    textAlign: 'center',
    fontSize: responsiveFontSize.xs,
    marginTop: responsiveMargin.md,
  },
  bottomSpacing: {
    height: scale(100),
  },
});