import { useTheme } from '@/contexts/ThemeContext';
import { getCategoryColor } from '@/utils/categoryIcons';
import { formatCurrency } from '@/utils/dateUtils';
import { responsiveFontSize, responsivePadding, scale } from '@/utils/responsive';
import React from 'react';
import { Dimensions, StyleSheet, Text, View } from 'react-native';
import { BarChart, PieChart } from 'react-native-chart-kit';

const screenWidth = Dimensions.get('window').width;

interface CategoryData {
    name: string;
    amount: number;
    percentage: number;
}

interface ExpenseChartProps {
    categories: CategoryData[];
    chartType?: 'pie' | 'bar';
}

export default function ExpenseChart({ categories, chartType = 'pie' }: ExpenseChartProps) {
    const { theme } = useTheme();

    if (categories.length === 0) {
        return (
            <View style={[styles.emptyContainer, { backgroundColor: theme.card, borderColor: theme.border }]}>
                <Text style={styles.emptyIcon}>📊</Text>
                <Text style={[styles.emptyText, { color: theme.textSecondary }]}>No data to display</Text>
                <Text style={[styles.emptySubtext, { color: theme.textTertiary }]}>Add some expenses to see charts!</Text>
            </View>
        );
    }

    // Prepare data for pie chart
    const pieData = categories.map((category, index) => ({
        name: category.name,
        population: category.amount,
        color: getCategoryColor(category.name),
        legendFontColor: theme.text,
        legendFontSize: 14,
    }));

    // Prepare data for bar chart
    const barData = {
        labels: categories.map(cat => cat.name.substring(0, 8)), // Truncate long names
        datasets: [
            {
                data: categories.map(cat => cat.amount),
                colors: categories.map(cat => () => getCategoryColor(cat.name)),
            },
        ],
    };

    const chartConfig = {
        backgroundColor: theme.surface,
        backgroundGradientFrom: theme.surface,
        backgroundGradientTo: theme.surface,
        decimalPlaces: 0,
        color: (opacity = 1) => theme.text + Math.round(opacity * 255).toString(16).padStart(2, '0'),
        labelColor: (opacity = 1) => theme.text + Math.round(opacity * 255).toString(16).padStart(2, '0'),
        style: {
            borderRadius: scale(16),
        },
        propsForLabels: {
            fontSize: responsiveFontSize.xs,
            fontWeight: '600',
        },
        propsForVerticalLabels: {
            fontSize: responsiveFontSize.xs,
        },
        propsForHorizontalLabels: {
            fontSize: responsiveFontSize.xs,
        },
    };

    if (chartType === 'bar') {
        return (
            <View style={[styles.chartContainer, { backgroundColor: theme.card, borderColor: theme.border }]}>
                <BarChart
                    data={barData}
                    width={screenWidth - 60}
                    height={scale(220)}
                    chartConfig={chartConfig}
                    style={styles.chart}
                    showValuesOnTopOfBars
                    fromZero
                    withCustomBarColorFromData
                    yAxisLabel=""
                    yAxisSuffix=""
                />
            </View>
        );
    }

    return (
        <View style={[styles.chartContainer, { backgroundColor: theme.card, borderColor: theme.border }]}>
            <PieChart
                data={pieData}
                width={screenWidth - 60}
                height={scale(220)}
                chartConfig={chartConfig}
                accessor="population"
                backgroundColor="transparent"
                paddingLeft="15"
                style={styles.chart}
            />

            {/* Custom Legend */}
            <View style={styles.legendContainer}>
                {categories.map((category, index) => (
                    <View key={index} style={styles.legendItem}>
                        <View
                            style={[
                                styles.legendColor,
                                { backgroundColor: getCategoryColor(category.name) }
                            ]}
                        />
                        <Text style={styles.legendText}>
                            {category.name} ({category.percentage.toFixed(1)}%)
                        </Text>
                        <Text style={styles.legendAmount}>
                            {formatCurrency(category.amount)}
                        </Text>
                    </View>
                ))}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    chartContainer: {
        borderRadius: scale(16),
        padding: responsivePadding.md,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 4,
        borderWidth: 1,
        alignItems: 'center',
    },
    chart: {
        borderRadius: scale(16),
    },
    emptyContainer: {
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
        marginBottom: responsivePadding.sm,
    },
    emptyText: {
        fontSize: responsiveFontSize.md,
        fontWeight: '600',
        textAlign: 'center',
    },
    emptySubtext: {
        fontSize: responsiveFontSize.sm,
        textAlign: 'center',
        marginTop: responsivePadding.xs,
    },
    legendContainer: {
        marginTop: responsivePadding.md,
        gap: responsivePadding.sm,
    },
    legendItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: responsivePadding.xs,
    },
    legendColor: {
        width: scale(12),
        height: scale(12),
        borderRadius: scale(6),
        marginRight: responsivePadding.sm,
    },
    legendText: {
        flex: 1,
        fontSize: responsiveFontSize.sm,
        fontWeight: '500',
        color: '#374151',
    },
    legendAmount: {
        fontSize: responsiveFontSize.sm,
        fontWeight: '600',
        color: '#374151',
    },
});