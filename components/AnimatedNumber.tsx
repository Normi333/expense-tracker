import { formatCurrency } from '@/utils/dateUtils';
import React, { useEffect, useRef, useState } from 'react';
import { Animated, Text } from 'react-native';

interface AnimatedNumberProps {
    value: number;
    style?: any;
    duration?: number;
}

export default function AnimatedNumber({ value, style, duration = 1000 }: AnimatedNumberProps) {
    const animatedValue = useRef(new Animated.Value(0)).current;
    const [displayValue, setDisplayValue] = useState(0);

    useEffect(() => {
        const listener = animatedValue.addListener(({ value: animValue }) => {
            setDisplayValue(animValue);
        });

        Animated.timing(animatedValue, {
            toValue: value,
            duration,
            useNativeDriver: false,
        }).start();

        return () => {
            animatedValue.removeListener(listener);
        };
    }, [value]);

    return (
        <Text style={style}>
            {formatCurrency(displayValue)}
        </Text>
    );
}