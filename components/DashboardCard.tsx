import { useTheme } from '@/contexts/ThemeContext';
import { responsiveFontSize, responsiveMargin, responsivePadding, scale } from '@/utils/responsive';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import AnimatedNumber from './AnimatedNumber';

interface DashboardCardProps {
    title: string;
    value: number;
    icon: string;
    type: 'income' | 'expense' | 'balance';
    subtitle?: string;
}

export default function DashboardCard({ title, value, icon, type, subtitle }: DashboardCardProps) {
    const { theme } = useTheme();

    const getCardColor = () => {
        switch (type) {
            case 'income':
                return theme.success;
            case 'expense':
                return theme.danger;
            case 'balance':
                return theme.primary;
            default:
                return theme.primary;
        }
    };

    const cardColor = getCardColor();

    return (
        <View style={[styles.container, { backgroundColor: theme.card, borderColor: theme.border }]}>
            <View style={styles.header}>
                <View style={[styles.iconContainer, { backgroundColor: cardColor + '20' }]}>
                    <Text style={styles.icon}>{icon}</Text>
                </View>
                <Text style={[styles.title, { color: theme.textSecondary }]}>{title}</Text>
            </View>

            <View style={styles.content}>
                <AnimatedNumber
                    value={value}
                    style={[styles.value, { color: cardColor }]}
                />
                {subtitle && (
                    <Text style={[styles.subtitle, { color: theme.textTertiary }]}>{subtitle}</Text>
                )}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        borderRadius: scale(16),
        padding: responsivePadding.md,
        marginHorizontal: responsiveMargin.xs,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 4,
        borderWidth: 1,
        minHeight: scale(120),
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: responsiveMargin.sm,
    },
    iconContainer: {
        width: scale(32),
        height: scale(32),
        borderRadius: scale(16),
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: responsiveMargin.sm,
    },
    icon: {
        fontSize: responsiveFontSize.md,
    },
    title: {
        fontSize: responsiveFontSize.sm,
        fontWeight: '600',
    },
    content: {
        alignItems: 'flex-start',
    },
    value: {
        fontSize: responsiveFontSize.xl,
        fontWeight: 'bold',
        marginBottom: responsiveMargin.xs,
    },
    subtitle: {
        fontSize: responsiveFontSize.xs,
    },
});