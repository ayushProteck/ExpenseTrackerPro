import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Expense } from '../types/expense';
import { colors, typography } from '../theme';
import { useExpenseStore } from '../store/expenseStore';
import MaterialIcons from '@react-native-vector-icons/material-icons';
type Props = { expense: Expense };

export const ExpenseItem: React.FC<Props> = ({ expense }) => {
  const deleteExpense = useExpenseStore((s) => s.deleteExpense);
  const [hover, setHover] = useState(false);
  return (
    <View
        style={{
            flexDirection:'row'
        }}
    >
    <View style={styles.container}>
      <View
        style={{
            flex: 1
        }}
      >
        <Text style={typography.h2}>{expense.title}</Text>
        <Text style={styles.category}>{expense.category}</Text>
        <Text style={styles.date}>{new Date(expense.date).toLocaleDateString()}</Text>
      </View>
      <View
        style={{
            justifyContent: 'space-between',
            alignSelf: "center",
            paddingHorizontal: 15
        }}
      >
        <Text style={typography.h2}>₹{expense.amount.toFixed(2)}</Text>
      </View>
    </View>
    <View style={{alignContent: 'center', justifyContent: 'center', marginLeft: 10}}>
        <Pressable 
            style={[styles.iconBG, {backgroundColor: hover ? '#f00' : '#fff'}]}
            onHoverIn={()=> setHover(true)}
            onHoverOut={()=> setHover(false)}
            hitSlop={{
                top: 10,
                bottom: 10,
                left: 10,
                right: 10
            }}
            onPress={() => deleteExpense(expense.id)}>
            <MaterialIcons 
                style={{paddingLeft: 3}} 
                name='delete-outline' 
                color={hover ? 'white' : 'red'} 
                size={30} 
            />
        </Pressable>
    </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 8,
    padding: 12,
    marginVertical: 6,
    backgroundColor: '#fff',
    justifyContent: 'space-between',
    borderRadius: 8,
    flexDirection: 'row',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  iconBG: {
    margin: 5,
    paddingHorizontal: 12,
    justifyContent: 'center',
    alignContent: "center",
    height: 60,
    width: 60,
    borderRadius: 30,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  category: {color: '#777',marginVertical: 2 },
  date: {color: '#999',fontSize: 12 },
  delete: {color: colors.danger,marginTop: 4 },
});
