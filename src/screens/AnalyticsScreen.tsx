import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import PieChart from 'react-native-pie-chart';
import { useExpenseStore } from '../store/expenseStore';
import MonthlySummary from '../components/MonthlySummary';

const { width } = Dimensions.get('window');

export default function AnalyticsScreen() {
  const expenses = useExpenseStore((s) => s.expenses);

  const grouped = expenses.reduce<Record<string, number>>((acc, e) => {
    acc[e.category] = (acc[e.category] || 0) + e.amount;
    return acc;
  }, {});

  const CATEGORY_COLORS = ['#4CAF50', '#2196F3', '#FF9800', '#E91E63', '#9C27B0', '#00BCD4', '#FFC107'];
  const categories = Object.keys(grouped);

  // ✅ Each slice must have both value and color
  const chartSlices = categories.map((cat, i) => ({
    value: grouped[cat],
    color: CATEGORY_COLORS[i % CATEGORY_COLORS.length],
    label: cat,
  }));

  if (!chartSlices.length) {
    return (
      <View style={styles.center}>
        <Text>No expenses yet 📊</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <PieChart
        widthAndHeight={width * 0.8}
        series={chartSlices}
        cover={0.9}
      />
      <View style={styles.legendContainer}>
        {chartSlices.map((slice, i) => (
          <View key={i} style={styles.legendItem}>
            <View style={[styles.colorBox, { backgroundColor: slice.color }]} />
            <Text style={styles.legendLabel}>{slice.label}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
    flex: 1
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  legendContainer: {
    marginTop: 16,
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignSelf:'center',
    position:'absolute'
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    margin: 8,
  },
  colorBox: {
    width: 16,
    height: 16,
    marginRight: 6,
    borderRadius: 4,
  },
  legendLabel: {
    fontSize: 14,
    color: '#333',
    fontWeight:'bold'
  },
});
