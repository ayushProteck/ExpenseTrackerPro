import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { TextInput, Button, HelperText, Portal, Dialog, RadioButton, Text } from 'react-native-paper';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { useExpenseStore } from '../store/expenseStore';

type Props = { onClose: () => void };

const categories = ['Food', 'Travel', 'Bills', 'Entertainment', 'Shopping', 'Others'];

const ExpenseSchema = Yup.object().shape({
  title: Yup.string().trim().required('Title is required'),
  amount: Yup.number().typeError('Amount must be a number').positive('Amount must be greater than 0').required('Amount is required'),
  category: Yup.string().required('Category is required'),
  date: Yup.date().required('Date is required'),
});

export const ExpenseForm: React.FC<Props> = ({ onClose }) => {
  const addExpense = useExpenseStore((s) => s.addExpense);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [dialogVisible, setDialogVisible] = useState(false);

  return (
    <Formik
      initialValues={{ title: '', amount: '', category: '', date: new Date() }}
      validationSchema={ExpenseSchema}
      onSubmit={(values) => {
        addExpense({
          title: values.title,
          amount: parseFloat(values.amount.toString()),
          category: values.category,
          date: values.date.toISOString(),
        });
        onClose();
      }}
    >
      {({ handleChange, handleBlur, handleSubmit, setFieldValue, values, errors, touched }) => (
        <View style={styles.container}>
          {/* Title */}
          <TextInput
            label="Expense Title"
            placeholder="Enter expense title"
            mode="outlined"
            value={values.title}
            activeOutlineColor="#910dfdff"
            outlineStyle={{ borderRadius: 15, padding: 12 }}
            outlineColor="#b75ffeff"
            textColor="#000"
            contentStyle={{ fontWeight: 'bold' }}
            placeholderTextColor="#aaaaaaff"
            onChangeText={handleChange('title')}
            onBlur={handleBlur('title')}
            error={touched.title && !!errors.title}
            style={styles.input}
          />
          {touched.title && errors.title && <HelperText type="error">{errors.title}</HelperText>}

          {/* Amount */}
          <TextInput
            label="Amount"
            placeholder="Enter amount in ₹"
            mode="outlined"
            outlineStyle={{ borderRadius: 15, padding: 12 }}
            textColor="#000"
            contentStyle={{ fontWeight: 'bold' }}
            keyboardType="numeric"
            value={values.amount.toString()}
            activeOutlineColor="#910dfdff"
            outlineColor="#b75ffeff"
            placeholderTextColor="#aaaaaa"
            onChangeText={handleChange('amount')}
            onBlur={handleBlur('amount')}
            error={touched.amount && !!errors.amount}
            style={styles.input}
          />
          {touched.amount && errors.amount && <HelperText type="error">{errors.amount}</HelperText>}

          {/* Category Dropdown */}
          <Button
            mode="outlined"
            onPress={() => setDialogVisible(true)}
            style={[styles.input]}
            labelStyle={{
              color: values.category ? '#000' : '#aaaaaa',
              fontWeight: 'bold',
              fontSize: 16,
            }}
          >
            {values.category || 'Select category'}
          </Button>
          {touched.category && errors.category && <HelperText type="error">{errors.category}</HelperText>}

          <Portal>
            <Dialog visible={dialogVisible} onDismiss={() => setDialogVisible(false)}>
              <Dialog.Title>Select Category</Dialog.Title>
              <Dialog.Content>
                <RadioButton.Group
                  onValueChange={(value) => {
                    setFieldValue('category', value);
                    setDialogVisible(false);
                  }}
                  value={values.category}
                >
                  {categories.map((cat) => (
                    <RadioButton.Item key={cat} label={cat} value={cat} />
                  ))}
                </RadioButton.Group>
              </Dialog.Content>
            </Dialog>
          </Portal>

          {/* Date Picker */}
          <Button
            mode="outlined"
            onPress={() => setShowDatePicker(true)}
            labelStyle={{ fontSize: 20, color: '#b75ffeff' }}
            style={{ marginBottom: 12, borderWidth: 2, borderColor: '#b75ffeff' }}
          >
            {`Date: ${values.date.toLocaleDateString()}`}
          </Button>
          {showDatePicker && (
            <DateTimePicker
              value={values.date}
              mode="date"
              display="default"
              maximumDate={new Date()}
              onChange={(_, selectedDate) => {
                setShowDatePicker(false);
                if (selectedDate) setFieldValue('date', selectedDate);
              }}
            />
          )}

          {/* Save Button */}
          <Button
            mode="contained"
            textColor="#fff"
            labelStyle={{ fontSize: 20, fontWeight: 'bold' }}
            onPress={handleSubmit as any}
            style={styles.saveButton}
          >
            Save Expense
          </Button>
        </View>
      )}
    </Formik>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    justifyContent: 'center',
    backgroundColor: '#fff',
    height: '100%',
  },
  input: {
    marginBottom: 8,
    backgroundColor: '#fff',
    borderRadius: 15,
    fontSize: 20,
  },
  saveButton: {
    marginTop: 16,
    fontSize: 16,
    fontWeight: 'bold',
  },
});
