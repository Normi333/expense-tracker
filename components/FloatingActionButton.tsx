import { useTheme } from '@/contexts/ThemeContext';
import { responsiveFontSize, scale } from '@/utils/responsive';
import { router } from 'expo-router';
import React from 'react';
import { Animated, StyleSheet, Text, TouchableOpacity } from 'react-native';

export default function FloatingActionButton() {
    const { theme } = useTheme();
    const scaleValue = new Animated.Value(1);

    const handlePressIn = () => {
        Animated.spring(scaleValue, {
            toValue: 0.95,
            useNativeDriver: true,
        }).start();
    };

    const handlePressOut = () => {
        Animated.spring(scaleValue, {
            toValue: 1,
            useNativeDriver: true,
        }).start();
    };

    const handlePress = () => {
        router.push('/add-expense');
    };

    return (
        <Animated.View
            style={[
                styles.container,
                {
                    backgroundColor: theme.primary,
                    transform: [{ scale: scaleValue }]
                }
            ]}
        >
            <TouchableOpacity
                style={styles.button}
                onPress={handlePress}
                onPressIn={handlePressIn}
                onPressOut={handlePressOut}
                activeOpacity={0.8}
            >
                <Text style={styles.icon}>+</Text>
            </TouchableOpacity>
        </Animated.View>
    );
}

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        bottom: scale(90),
        right: scale(20),
        width: scale(56),
        height: scale(56),
        borderRadius: scale(28),
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 8,
    },
    button: {
        width: '100%',
        height: '100%',
        borderRadius: scale(28),
        alignItems: 'center',
        justifyContent: 'center',
    },
    icon: {
        fontSize: responsiveFontSize.xl,
        fontWeight: 'bold',
        color: 'white',
    },
});