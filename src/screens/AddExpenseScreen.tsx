import React, { useState } from 'react';
import { View, Button, ScrollView } from 'react-native';
import { ExpenseForm } from '../components/ExpenseForm';

export default function AddExpenseScreen({ navigation }) {
  const [showForm, setShowForm] = useState(true);

  return (
    <View 
        style={{ flex: 1 }}

    >
      {showForm && <ExpenseForm onClose={() => navigation.goBack()} />}
    </View>
  );
}
