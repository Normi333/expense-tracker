import Header from '@/components/Header';
import { useTheme } from '@/contexts/ThemeContext';
import { useTransactions } from '@/contexts/TransactionContext';
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from '@/types/transaction';
import { getCategoryColor, getCategoryIcon } from '@/utils/categoryIcons';
import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function AddTransactionScreen() {
    const [amount, setAmount] = useState('');
    const [description, setDescription] = useState('');
    const [category, setCategory] = useState('');
    const [type, setType] = useState<'income' | 'expense'>('expense');
    const { addTransaction } = useTransactions();
    const { theme } = useTheme();

    const currentCategories = type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;

    const handleAddTransaction = async () => {
        if (!amount || !description) {
            Alert.alert('Error', 'Please fill in amount and description');
            return;
        }

        if (!category) {
            Alert.alert('Error', 'Please select a category');
            return;
        }

        const numericAmount = parseFloat(amount);
        if (isNaN(numericAmount) || numericAmount <= 0) {
            Alert.alert('Error', 'Please enter a valid amount');
            return;
        }

        try {
            await addTransaction({
                amount: numericAmount,
                description: description.trim(),
                category,
                type,
                date: new Date(),
            });

            Alert.alert('Success', `${type === 'income' ? 'Income' : 'Expense'} added successfully!`, [
                {
                    text: 'OK', onPress: () => {
                        setAmount('');
                        setDescription('');
                        setCategory('');
                        setType('expense');
                    }
                }
            ]);
        } catch (error) {
            Alert.alert('Error', 'Failed to add transaction. Please try again.');
        }
    };

    return (
        <View style={[styles.container, { backgroundColor: theme.background }]}>
            <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
                {/* Header */}
                <Header
                    title="Add Transaction"
                    subtitle="Record your income and expenses"
                    icon="💰"
                />

                {/* Form */}
                <View style={styles.formContainer}>
                    {/* Type Selection */}
                    <View style={[styles.inputCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
                        <Text style={[styles.inputLabel, { color: theme.text }]}>Type</Text>
                        <View style={styles.typeContainer}>
                            <TouchableOpacity
                                style={[
                                    styles.typeButton,
                                    {
                                        backgroundColor: type === 'expense' ? theme.danger : 'transparent',
                                        borderColor: theme.border,
                                    }
                                ]}
                                onPress={() => {
                                    setType('expense');
                                    setCategory('');
                                }}
                            >
                                <Text style={styles.typeIcon}>💸</Text>
                                <Text
                                    style={[
                                        styles.typeText,
                                        { color: type === 'expense' ? 'white' : theme.textSecondary }
                                    ]}
                                >
                                    Expense
                                </Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={[
                                    styles.typeButton,
                                    {
                                        backgroundColor: type === 'income' ? theme.success : 'transparent',
                                        borderColor: theme.border,
                                    }
                                ]}
                                onPress={() => {
                                    setType('income');
                                    setCategory('');
                                }}
                            >
                                <Text style={styles.typeIcon}>💰</Text>
                                <Text
                                    style={[
                                        styles.typeText,
                                        { color: type === 'income' ? 'white' : theme.textSecondary }
                                    ]}
                                >
                                    Income
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </View>

                    {/* Amount Input */}
                    <View style={[styles.inputCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
                        <Text style={[styles.inputLabel, { color: theme.text }]}>Amount (₨)</Text>
                        <TextInput
                            style={[styles.amountInput, { color: theme.text }]}
                            value={amount}
                            onChangeText={setAmount}
                            placeholder="0.00"
                            placeholderTextColor={theme.textTertiary}
                            keyboardType="numeric"
                        />
                    </View>

                    {/* Description Input */}
                    <View style={[styles.inputCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
                        <Text style={[styles.inputLabel, { color: theme.text }]}>Description</Text>
                        <TextInput
                            style={[styles.descriptionInput, { color: theme.text }]}
                            value={description}
                            onChangeText={setDescription}
                            placeholder={type === 'income' ? 'Source of income' : 'What did you spend on?'}
                            placeholderTextColor={theme.textTertiary}
                        />
                    </View>

                    {/* Category Selection */}
                    <View style={[styles.inputCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
                        <Text style={[styles.inputLabel, { color: theme.text }]}>Category</Text>
                        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryScroll}>
                            {currentCategories.map((cat) => (
                                <TouchableOpacity
                                    key={cat}
                                    style={[
                                        styles.categoryButton,
                                        {
                                            backgroundColor: category === cat
                                                ? getCategoryColor(cat)
                                                : getCategoryColor(cat) + '20'
                                        }
                                    ]}
                                    onPress={() => setCategory(cat)}
                                >
                                    <Text style={styles.categoryIcon}>
                                        {getCategoryIcon(cat)}
                                    </Text>
                                    <Text style={[
                                        styles.categoryText,
                                        { color: category === cat ? 'white' : theme.text }
                                    ]}>
                                        {cat}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </ScrollView>
                    </View>

                    {/* Add Button */}
                    <TouchableOpacity
                        style={[styles.addButton, { backgroundColor: type === 'income' ? theme.success : theme.primary }]}
                        onPress={handleAddTransaction}
                    >
                        <Text style={styles.addButtonText}>
                            Add {type === 'income' ? 'Income' : 'Expense'}
                        </Text>
                    </TouchableOpacity>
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

    formContainer: {
        paddingHorizontal: 24,
        paddingVertical: 24,
        gap: 24,
    },
    inputCard: {
        borderRadius: 16,
        padding: 24,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 2,
        borderWidth: 1,
    },
    inputLabel: {
        fontSize: 14,
        fontWeight: '600',
        marginBottom: 12,
    },
    typeContainer: {
        flexDirection: 'row',
        gap: 12,
    },
    typeButton: {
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
    typeIcon: {
        fontSize: 16,
    },
    typeText: {
        fontSize: 14,
        fontWeight: '600',
    },
    amountInput: {
        fontSize: 24,
        fontWeight: 'bold',
        paddingVertical: 8,
    },
    descriptionInput: {
        fontSize: 18,
        paddingVertical: 8,
    },
    categoryScroll: {
        marginTop: 16,
    },
    categoryButton: {
        alignItems: 'center',
        padding: 16,
        borderRadius: 12,
        marginRight: 12,
        minWidth: 80,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
    },
    categoryIcon: {
        fontSize: 24,
        marginBottom: 8,
    },
    categoryText: {
        fontSize: 12,
        fontWeight: '600',
    },
    addButton: {
        borderRadius: 16,
        padding: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 8,
    },
    addButtonText: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
        textAlign: 'center',
    },
    bottomSpacing: {
        height: 80,
    },
});