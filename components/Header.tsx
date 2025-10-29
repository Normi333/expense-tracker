import { useTheme } from '@/contexts/ThemeContext';
import { hp, responsiveFontSize, responsiveMargin, responsivePadding, scale } from '@/utils/responsive';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface HeaderProps {
    title: string;
    subtitle?: string;
    icon?: string;
    showBackground?: boolean;
}

export default function Header({ title, subtitle, icon, showBackground = true }: HeaderProps) {
    const { theme } = useTheme();

    return (
        <View style={[
            styles.container,
            showBackground && { backgroundColor: theme.surface },
            !showBackground && { backgroundColor: 'transparent' }
        ]}>
            <View style={styles.content}>
                {/* Icon and Title Row */}
                <View style={styles.titleRow}>
                    {icon && (
                        <View style={[styles.iconContainer, { backgroundColor: theme.primary + '15' }]}>
                            <Text style={styles.icon}>{icon}</Text>
                        </View>
                    )}
                    <View style={styles.titleContainer}>
                        <Text style={[styles.title, { color: theme.text }]}>{title}</Text>
                        {subtitle && (
                            <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
                                {subtitle}
                            </Text>
                        )}
                    </View>
                </View>

                {/* Decorative line */}
                <View style={[styles.decorativeLine, { backgroundColor: theme.primary }]} />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        paddingTop: hp(6),
        paddingBottom: responsivePadding.lg,
        paddingHorizontal: responsivePadding.lg,
    },
    content: {
        alignItems: 'flex-start',
    },
    titleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: responsiveMargin.sm,
    },
    iconContainer: {
        width: scale(48),
        height: scale(48),
        borderRadius: scale(24),
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: responsiveMargin.md,
    },
    icon: {
        fontSize: responsiveFontSize.xl,
    },
    titleContainer: {
        flex: 1,
    },
    title: {
        fontSize: responsiveFontSize.xxxl,
        fontWeight: 'bold',
        marginBottom: responsiveMargin.xs / 2,
    },
    subtitle: {
        fontSize: responsiveFontSize.md,
        lineHeight: responsiveFontSize.md * 1.3,
    },
    decorativeLine: {
        width: scale(40),
        height: scale(3),
        borderRadius: scale(2),
        marginTop: responsiveMargin.xs,
    },
});