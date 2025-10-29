import { useTheme } from '@/contexts/ThemeContext';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface ChartTypeToggleProps {
    chartType: 'pie' | 'bar';
    onChartTypeChange: (type: 'pie' | 'bar') => void;
}

export default function ChartTypeToggle({ chartType, onChartTypeChange }: ChartTypeToggleProps) {
    const { theme } = useTheme();

    return (
        <View style={[styles.container, { backgroundColor: theme.border }]}>
            <TouchableOpacity
                style={[
                    styles.button,
                    chartType === 'pie' && styles.activeButton,
                ]}
                onPress={() => onChartTypeChange('pie')}
            >
                <Text style={styles.icon}>🥧</Text>
                <Text
                    style={[
                        styles.buttonText,
                        chartType === 'pie' && styles.activeButtonText,
                    ]}
                >
                    Pie Chart
                </Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={[
                    styles.button,
                    chartType === 'bar' && styles.activeButton,
                ]}
                onPress={() => onChartTypeChange('bar')}
            >
                <Text style={styles.icon}>📊</Text>
                <Text
                    style={[
                        styles.buttonText,
                        chartType === 'bar' && styles.activeButtonText,
                    ]}
                >
                    Bar Chart
                </Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        backgroundColor: '#F3F4F6',
        borderRadius: 12,
        padding: 4,
        marginBottom: 20,
    },
    button: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderRadius: 8,
        gap: 8,
    },
    activeButton: {
        backgroundColor: 'white',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
    },
    icon: {
        fontSize: 16,
    },
    buttonText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#6B7280',
    },
    activeButtonText: {
        color: '#3B82F6',
    },
});