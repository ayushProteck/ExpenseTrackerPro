import React from 'react';
import { View, FlatList, StyleSheet, Text } from 'react-native';
import { useExpenseStore } from '../store/expenseStore';
import { ExpenseItem } from '../components/ExpenseItem';
import { typography } from '../theme';

export default function HomeScreen() {
  const expenses = useExpenseStore((s) => s.expenses);
  const total = expenses.reduce((sum, e) => sum + e.amount, 0);

  return (
    <View style={styles.container}>
      <View
        style={styles.totalContainer}
      >
          <Text style={[typography.h1, {color: '#8200baff'}]}>Total: </Text>
          <Text style={[typography.h1, {}]}>
            ₹{total.toFixed(2)}
          </Text>
      </View>
      <FlatList
        data={expenses}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ExpenseItem expense={item} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({ 
    container: { 
        flex: 1, 
        padding: 16, 
        backgroundColor: '#F5F5F5' 
    },
    totalContainer: {
        flexDirection: 'row',
        backgroundColor: "#fff",
        justifyContent: 'space-between',
        alignItems: "center",
        borderRadius: 15,
        padding: 15,
        marginBottom: 5,
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowRadius: 5,
        elevation: 2,
        }
});
