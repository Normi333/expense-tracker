import { useTheme } from '@/contexts/ThemeContext';
import { FilterPeriod, getPeriodLabel } from '@/utils/filterUtils';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface FilterTabsProps {
    selectedPeriod: FilterPeriod;
    onPeriodChange: (period: FilterPeriod) => void;
}

const periods: FilterPeriod[] = ['week', 'month', 'all'];

export default function FilterTabs({ selectedPeriod, onPeriodChange }: FilterTabsProps) {
    const { theme } = useTheme();

    return (
        <View style={[styles.container, { backgroundColor: theme.border }]}>
            {periods.map((period) => (
                <TouchableOpacity
                    key={period}
                    style={[
                        styles.tab,
                        selectedPeriod === period && [styles.activeTab, { backgroundColor: theme.surface }],
                    ]}
                    onPress={() => onPeriodChange(period)}
                >
                    <Text
                        style={[
                            styles.tabText,
                            { color: selectedPeriod === period ? theme.primary : theme.textSecondary },
                        ]}
                    >
                        {getPeriodLabel(period)}
                    </Text>
                </TouchableOpacity>
            ))}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        borderRadius: 12,
        padding: 4,
        marginBottom: 20,
    },
    tab: {
        flex: 1,
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderRadius: 8,
        alignItems: 'center',
    },
    activeTab: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
    },
    tabText: {
        fontSize: 14,
        fontWeight: '600',
    },
});