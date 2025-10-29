import AnimatedNumber from '@/components/AnimatedNumber';
import ChartTypeToggle from '@/components/ChartTypeToggle';
import ExpenseChart from '@/components/ExpenseChart';
import FilterTabs from '@/components/FilterTabs';
import Header from '@/components/Header';
import PeriodSummary from '@/components/PeriodSummary';
import { useTheme } from '@/contexts/ThemeContext';
import { useTransactions } from '@/contexts/TransactionContext';
import { getCategoryColor, getCategoryIcon } from '@/utils/categoryIcons';
import { formatCurrency } from '@/utils/dateUtils';
import { FilterPeriod, getDateRangeForPeriod, getPeriodLabel } from '@/utils/filterUtils';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

export default function AnalyticsScreen() {
    const { theme } = useTheme();
    const { transactions, getTotalForPeriod, loading } = useTransactions();
    const [selectedPeriod, setSelectedPeriod] = useState<FilterPeriod>('month');
    const [chartType, setChartType] = useState<'pie' | 'bar'>('pie');

    // Get date range for selected period
    const dateRange = getDateRangeForPeriod(selectedPeriod);
    const periodTotal = getTotalForPeriod(dateRange.start, dateRange.end);

    // Filter transactions for the selected period
    const filteredTransactions = transactions.filter(
        transaction => transaction.date >= dateRange.start && transaction.date <= dateRange.end
    );

    // Get category totals for filtered transactions
    const categoryTotals = filteredTransactions.reduce((acc, transaction) => {
        acc[transaction.category] = (acc[transaction.category] || 0) + transaction.amount;
        return acc;
    }, {} as { [category: string]: number });

    const categories = ['Food', 'Transport', 'Shopping', 'Bills', 'Entertainment', 'Other'].map(name => {
        const amount = categoryTotals[name] || 0;
        const percentage = periodTotal > 0 ? (amount / periodTotal) * 100 : 0;
        return { name, amount, percentage };
    }).filter(cat => cat.amount > 0).sort((a, b) => b.amount - a.amount);

    // Generate insights
    const getInsights = () => {
        if (filteredTransactions.length === 0) {
            return `💡 No expenses recorded for ${getPeriodLabel(selectedPeriod).toLowerCase()}. Start tracking to get insights!`;
        }

        const topCategory = categories[0];
        if (topCategory) {
            const periodLabel = getPeriodLabel(selectedPeriod).toLowerCase();
            return `💡 Your biggest expense category ${periodLabel} is ${topCategory.name} (${topCategory.percentage.toFixed(1)}%)`;
        }

        return "💡 Great job tracking your expenses!";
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
                    title="Analytics"
                    subtitle="Analyze your spending patterns and trends"
                    icon="📈"
                />

                {/* Period Summary */}
                <View style={styles.summaryContainer}>
                    <View style={styles.monthlySummaryCard}>
                        <Text style={styles.monthlyLabel}>{getPeriodLabel(selectedPeriod)}</Text>
                        <AnimatedNumber
                            value={periodTotal}
                            style={styles.monthlyAmount}
                        />
                        <Text style={styles.monthlyDescription}>Total spent</Text>
                    </View>
                </View>

                {/* Filter Tabs */}
                <View style={styles.filtersContainer}>
                    <FilterTabs
                        selectedPeriod={selectedPeriod}
                        onPeriodChange={setSelectedPeriod}
                    />

                    {/* Period Summary Stats */}
                    <PeriodSummary
                        total={periodTotal}
                        transactionCount={filteredTransactions.length}
                        period={getPeriodLabel(selectedPeriod)}
                    />
                </View>

                {/* Chart Type Toggle */}
                <View style={styles.filtersContainer}>
                    <ChartTypeToggle
                        chartType={chartType}
                        onChartTypeChange={setChartType}
                    />
                </View>

                {/* Expense Chart */}
                <View style={styles.chartContainer}>
                    <Text style={styles.sectionTitle}>Spending Breakdown</Text>
                    <ExpenseChart
                        categories={categories}
                        chartType={chartType}
                    />
                </View>

                {/* Category Details */}
                {categories.length > 0 && (
                    <View style={styles.categoryContainer}>
                        <Text style={styles.sectionTitle}>Category Details</Text>
                        <View style={styles.categoriesList}>
                            {categories.map((category, index) => (
                                <View key={index} style={styles.categoryItem}>
                                    {/* Category Header */}
                                    <View style={styles.categoryHeader}>
                                        <View style={styles.categoryTitleContainer}>
                                            <View
                                                style={[
                                                    styles.categoryIconContainer,
                                                    { backgroundColor: getCategoryColor(category.name) + '20' }
                                                ]}
                                            >
                                                <Text style={styles.categoryIcon}>{getCategoryIcon(category.name)}</Text>
                                            </View>
                                            <Text style={styles.categoryName}>{category.name}</Text>
                                        </View>
                                        <Text style={styles.categoryAmount}>
                                            {formatCurrency(category.amount)}
                                        </Text>
                                    </View>

                                    {/* Progress Bar */}
                                    <View style={styles.progressBarContainer}>
                                        <View
                                            style={[
                                                styles.progressBar,
                                                {
                                                    width: `${category.percentage}%`,
                                                    backgroundColor: getCategoryColor(category.name)
                                                }
                                            ]}
                                        />
                                    </View>

                                    {/* Percentage */}
                                    <Text style={styles.categoryPercentage}>
                                        {category.percentage.toFixed(1)}% of total spending
                                    </Text>
                                </View>
                            ))}
                        </View>
                    </View>
                )}

                {/* Insights */}
                <View style={styles.insightsContainer}>
                    <Text style={styles.sectionTitle}>Quick Insights</Text>
                    <View style={styles.insightCard}>
                        <Text style={styles.insightText}>{getInsights()}</Text>
                    </View>
                </View>

                {/* Bottom Spacing */}
                <View style={styles.bottomSpacing} />
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F9FAFB',
    },
    loadingContainer: {
        flex: 1,
        backgroundColor: '#F9FAFB',
        justifyContent: 'center',
        alignItems: 'center',
    },
    loadingText: {
        color: '#6B7280',
        fontSize: 18,
    },
    scrollView: {
        flex: 1,
    },

    summaryContainer: {
        paddingHorizontal: 24,
        paddingVertical: 24,
    },
    monthlySummaryCard: {
        backgroundColor: '#3B82F6',
        borderRadius: 16,
        padding: 24,
        shadowColor: '#3B82F6',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.3,
        shadowRadius: 16,
        elevation: 8,
    },
    monthlyLabel: {
        color: 'white',
        fontSize: 14,
        fontWeight: '600',
        marginBottom: 8,
    },
    monthlyAmount: {
        fontSize: 36,
        fontWeight: 'bold',
        color: 'white',
    },
    monthlyDescription: {
        color: '#BFDBFE',
        marginTop: 4,
    },
    filtersContainer: {
        paddingHorizontal: 24,
        paddingBottom: 16,
    },
    chartContainer: {
        paddingHorizontal: 24,
        paddingBottom: 24,
    },
    categoryContainer: {
        paddingHorizontal: 24,
        paddingBottom: 24,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#111827',
        marginBottom: 16,
    },
    categoriesList: {
        gap: 16,
    },
    categoryItem: {
        backgroundColor: 'white',
        borderRadius: 12,
        padding: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 2,
        borderWidth: 1,
        borderColor: '#F3F4F6',
    },
    categoryHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 12,
    },
    categoryTitleContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    categoryIconContainer: {
        width: 40,
        height: 40,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
    },
    categoryIcon: {
        fontSize: 18,
    },
    categoryName: {
        color: '#111827',
        fontWeight: '600',
        fontSize: 18,
    },
    categoryAmount: {
        color: '#111827',
        fontWeight: 'bold',
        fontSize: 18,
    },
    progressBarContainer: {
        backgroundColor: '#E5E7EB',
        borderRadius: 6,
        height: 12,
        marginBottom: 8,
    },
    progressBar: {
        height: 12,
        borderRadius: 6,
    },
    categoryPercentage: {
        color: '#9CA3AF',
        fontSize: 14,
        textAlign: 'right',
    },
    insightsContainer: {
        paddingHorizontal: 24,
        paddingBottom: 24,
    },
    insightCard: {
        backgroundColor: '#FEF3C7',
        borderWidth: 1,
        borderColor: '#FDE68A',
        borderRadius: 16,
        padding: 16,
    },
    insightText: {
        color: '#92400E',
        fontSize: 16,
    },
    bottomSpacing: {
        height: 80,
    },
});