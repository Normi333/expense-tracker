import { formatCurrency } from '@/utils/dateUtils';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface PeriodSummaryProps {
    total: number;
    transactionCount: number;
    period: string;
}

export default function PeriodSummary({ total, transactionCount, period }: PeriodSummaryProps) {
    const averagePerTransaction = transactionCount > 0 ? total / transactionCount : 0;

    return (
        <View style={styles.container}>
            <View style={styles.statItem}>
                <Text style={styles.statValue}>{transactionCount}</Text>
                <Text style={styles.statLabel}>Transactions</Text>
            </View>

            <View style={styles.divider} />

            <View style={styles.statItem}>
                <Text style={styles.statValue}>{formatCurrency(averagePerTransaction)}</Text>
                <Text style={styles.statLabel}>Average per transaction</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: 'white',
        borderRadius: 16,
        padding: 20,
        flexDirection: 'row',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 2,
        borderWidth: 1,
        borderColor: '#F3F4F6',
        marginBottom: 16,
    },
    statItem: {
        flex: 1,
        alignItems: 'center',
    },
    statValue: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#111827',
        marginBottom: 4,
    },
    statLabel: {
        fontSize: 14,
        color: '#6B7280',
        textAlign: 'center',
    },
    divider: {
        width: 1,
        height: 40,
        backgroundColor: '#E5E7EB',
        marginHorizontal: 20,
    },
});