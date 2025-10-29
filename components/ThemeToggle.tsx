import { ThemeMode, useTheme } from '@/contexts/ThemeContext';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function ThemeToggle() {
    const { theme, themeMode, setThemeMode } = useTheme();

    const modes: { mode: ThemeMode; icon: string; label: string }[] = [
        { mode: 'light', icon: '☀️', label: 'Light' },
        { mode: 'dark', icon: '🌙', label: 'Dark' },
        { mode: 'system', icon: '📱', label: 'System' },
    ];

    return (
        <View style={[styles.container, { backgroundColor: theme.card, borderColor: theme.border }]}>
            <Text style={[styles.title, { color: theme.text }]}>Theme</Text>
            <View style={styles.toggleContainer}>
                {modes.map((modeOption) => (
                    <TouchableOpacity
                        key={modeOption.mode}
                        style={[
                            styles.toggleButton,
                            {
                                backgroundColor: themeMode === modeOption.mode ? theme.primary : 'transparent',
                                borderColor: theme.border,
                            }
                        ]}
                        onPress={() => setThemeMode(modeOption.mode)}
                    >
                        <Text style={styles.toggleIcon}>{modeOption.icon}</Text>
                        <Text
                            style={[
                                styles.toggleLabel,
                                {
                                    color: themeMode === modeOption.mode ? 'white' : theme.textSecondary
                                }
                            ]}
                        >
                            {modeOption.label}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        borderRadius: 16,
        padding: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 2,
        borderWidth: 1,
        marginBottom: 16,
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 16,
    },
    toggleContainer: {
        flexDirection: 'row',
        gap: 8,
    },
    toggleButton: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderRadius: 12,
        borderWidth: 1,
        gap: 8,
    },
    toggleIcon: {
        fontSize: 16,
    },
    toggleLabel: {
        fontSize: 14,
        fontWeight: '600',
    },
});