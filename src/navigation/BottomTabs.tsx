import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '../screens/HomeScreen';
import AddExpenseScreen from '../screens/AddExpenseScreen';
import AnalyticsScreen from '../screens/AnalyticsScreen';
import MaterialIcons from '@react-native-vector-icons/material-icons';
import { Text } from 'react-native';
import { typography } from '../theme';
import MonthlyReportScreen from '../screens/MonthyReport';

const Tab = createBottomTabNavigator();

export default function BottomTabs() {
  return (
    <Tab.Navigator
        screenOptions={{
            headerTitleStyle : typography.title,
        }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{ tabBarIcon: ({ color, size } : {color: string, size : number}) => (
            <MaterialIcons name="home" size={size} color={color} />
        ),
        headerShown: true
     }}
      />
      <Tab.Screen
        name="Add"
        component={AddExpenseScreen}
        options={{ tabBarIcon: ({ color, size } : {color: string, size : number}) => (
            <MaterialIcons name="add-circle-outline" size={size} color={color} />
        ) }}
      />
      <Tab.Screen
        name="Analytics"
        component={AnalyticsScreen}
        options={{ tabBarIcon: ({ color, size } : {color: string, size : number}) => (
            <MaterialIcons name="pie-chart" size={size} color={color} />
        ) }}
      />
      <Tab.Screen
        name="Monthly Report"
        component={MonthlyReportScreen}
        options={{ tabBarIcon: ({ color, size } : {color: string, size : number}) => (
            <MaterialIcons name="list-alt" size={size} color={color} />
        ) }}
      />
    </Tab.Navigator>
  );
}