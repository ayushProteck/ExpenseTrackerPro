import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from 'react-native';
import { useExpenseStore } from '../store/expenseStore';
import { format, parseISO } from 'date-fns';

const MonthlySummary: React.FC = () => {
  const expenses = useExpenseStore((s) => s.expenses);
  const [expandedMonth, setExpandedMonth] = useState<string | null>(null);

  // Group expenses by month
  const grouped = expenses.reduce<Record<string, { total: number; items: typeof expenses }>>((acc, e) => {
    const date = new Date(e.date);
    const key = format(date, 'MMMM yyyy'); // e.g., "October 2025"
    if (!acc[key]) acc[key] = { total: 0, items: [] };
    acc[key].total += e.amount;
    acc[key].items.push(e);
    return acc;
  }, {});

  const summaryItems = Object.entries(grouped)
    .sort((a, b) => {
      const dateA = new Date(a[1].items[0].date);
      const dateB = new Date(b[1].items[0].date);
      return dateB.getTime() - dateA.getTime(); // latest first
    })
    .map(([month, data]) => ({
      month,
      total: data.total,
      items: data.items,
    }));

  return (
    <View style={styles.container}>

      <FlatList
        data={summaryItems}
        keyExtractor={(item) => item.month}
        renderItem={({ item }) => (
          <View style={styles.monthBlock}>
            <TouchableOpacity
              onPress={() =>
                setExpandedMonth(expandedMonth === item.month ? null : item.month)
              }
              style={styles.monthHeader}
            >
              <Text style={styles.monthText}>{item.month}</Text>
              <Text style={styles.amountText}>₹{item.total.toFixed(2)}</Text>
            </TouchableOpacity>

            {expandedMonth === item.month && (
              <View style={styles.expenseList}>
                {item.items.map((expense) => (
  <View key={expense.id} style={styles.expenseRow}>
    <Text style={styles.expenseTitle}>• {expense.title}</Text>
    <Text style={styles.expenseDate}>{format(parseISO(expense.date), 'dd MMM')}</Text>
    <Text style={styles.expenseAmount}>₹{expense.amount.toFixed(2)}</Text>
  </View>
))}

              </View>
            )}
          </View>
        )}
        ListEmptyComponent={<Text style={styles.empty}>No expenses recorded 📭</Text>}
      />
    </View>
  );
};

export default MonthlySummary;

const styles = StyleSheet.create({
  container: {
    padding: 16,
    // backgroundColor: '#fff',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#4CAF50',
  },
  monthBlock: {
    marginBottom: 12,
    padding: 8,
    backgroundColor: "#fff",
    borderRadius: 15,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  monthHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignContent:"center",
    paddingVertical: 8,
  },
  monthText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  amountText: {
    fontSize: 16,
    color: '#2196F3',
  },
  expenseRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
    paddingRight: 4,
  },
  expenseTitle: {
    flex: 1,
    fontSize: 14,
    color: '#555',
  },
  expenseDate: {
    flex: 1,
    fontSize: 14,
    textAlign: 'center',
    color: '#777',
  },
  expenseAmount: {
    flex: 1,
    fontSize: 14,
    textAlign: 'right',
    color: '#2196F3',
  },
  empty: {
    marginTop: 32,
    textAlign: 'center',
    fontSize: 16,
    color: '#aaa',
  },
});
