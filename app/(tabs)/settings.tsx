import Header from '@/components/Header';
import ThemeToggle from '@/components/ThemeToggle';
import { useTheme } from '@/contexts/ThemeContext';
import { NotificationService } from '@/services/NotificationService';
import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';

export default function SettingsScreen() {
    const { theme } = useTheme();
    const [notificationsEnabled, setNotificationsEnabled] = useState(true);

    const handleNotificationToggle = async (value: boolean) => {
        setNotificationsEnabled(value);

        if (value) {
            const hasPermission = await NotificationService.requestPermissions();
            if (hasPermission) {
                await NotificationService.scheduleDailyReminder();
                Alert.alert('Success', 'Daily reminders enabled!');
            } else {
                setNotificationsEnabled(false);
                Alert.alert('Permission Required', 'Please enable notifications in your device settings.');
            }
        } else {
            await NotificationService.cancelAllNotifications();
            Alert.alert('Success', 'Daily reminders disabled.');
        }
    };

    const handleTestNotification = async () => {
        await NotificationService.sendInstantNotification(
            'Test Notification 🔔',
            'This is a test notification from your Expense Tracker!'
        );
    };

    return (
        <View style={[styles.container, { backgroundColor: theme.background }]}>
            <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
                {/* Header */}
                <Header
                    title="Settings"
                    subtitle="Customize your app preferences"
                    icon="⚙️"
                />

                <View style={styles.content}>
                    {/* Theme Toggle */}
                    <ThemeToggle />

                    {/* Notifications */}
                    <View style={[styles.settingCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
                        <Text style={[styles.settingTitle, { color: theme.text }]}>Notifications</Text>

                        <View style={styles.settingItem}>
                            <View style={styles.settingLeft}>
                                <Text style={styles.settingIcon}>🔔</Text>
                                <View>
                                    <Text style={[styles.settingLabel, { color: theme.text }]}>Daily Reminders</Text>
                                    <Text style={[styles.settingDescription, { color: theme.textSecondary }]}>
                                        Get reminded to log your expenses
                                    </Text>
                                </View>
                            </View>
                            <Switch
                                value={notificationsEnabled}
                                onValueChange={handleNotificationToggle}
                                trackColor={{ false: theme.border, true: theme.primary + '40' }}
                                thumbColor={notificationsEnabled ? theme.primary : theme.textTertiary}
                            />
                        </View>

                        <TouchableOpacity style={styles.testButton} onPress={handleTestNotification}>
                            <Text style={[styles.testButtonText, { color: theme.primary }]}>Test Notification</Text>
                        </TouchableOpacity>
                    </View>

                    {/* App Info */}
                    <View style={[styles.settingCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
                        <Text style={[styles.settingTitle, { color: theme.text }]}>About</Text>

                        <View style={styles.infoItem}>
                            <Text style={[styles.infoLabel, { color: theme.textSecondary }]}>Version</Text>
                            <Text style={[styles.infoValue, { color: theme.text }]}>1.0.0</Text>
                        </View>

                        <View style={styles.infoItem}>
                            <Text style={[styles.infoLabel, { color: theme.textSecondary }]}>Currency</Text>
                            <Text style={[styles.infoValue, { color: theme.text }]}>Nepali Rupee (₨)</Text>
                        </View>

                        <View style={styles.infoItem}>
                            <Text style={[styles.infoLabel, { color: theme.textSecondary }]}>Developer</Text>
                            <Text style={[styles.infoValue, { color: theme.text }]}>Expense Tracker Team</Text>
                        </View>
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
    },
    scrollView: {
        flex: 1,
    },

    content: {
        paddingHorizontal: 24,
        paddingVertical: 16,
    },
    settingCard: {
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
    settingTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 16,
    },
    settingItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 16,
    },
    settingLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    settingIcon: {
        fontSize: 20,
        marginRight: 12,
    },
    settingLabel: {
        fontSize: 16,
        fontWeight: '600',
    },
    settingDescription: {
        fontSize: 14,
        marginTop: 2,
    },
    testButton: {
        alignSelf: 'flex-start',
        paddingVertical: 8,
        paddingHorizontal: 16,
    },
    testButtonText: {
        fontSize: 14,
        fontWeight: '600',
    },
    infoItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 8,
    },
    infoLabel: {
        fontSize: 16,
    },
    infoValue: {
        fontSize: 16,
        fontWeight: '600',
    },
    bottomSpacing: {
        height: 80,
    },
});