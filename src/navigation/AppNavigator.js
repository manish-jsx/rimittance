import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import InvoiceScreen from '../screens/InvoiceScreen';
import SubmittedScreen from '../screens/SubmittedScreen';
import RemittanceScreen from '../screens/RemittanceScreen';
import ReportScreen from '../screens/ReportScreen';
import NotificationScreen from '../screens/NotificationScreen';
import SettingsScreen from '../screens/SettingsScreen';

const Stack = createStackNavigator();

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Invoice">
        <Stack.Screen name="Invoice" component={InvoiceScreen} />
        <Stack.Screen name="Submitted" component={SubmittedScreen} />
        <Stack.Screen name="Remittance" component={RemittanceScreen} />
        <Stack.Screen name="Report" component={ReportScreen} />
        <Stack.Screen name="Notification" component={NotificationScreen} />
        <Stack.Screen name="Settings" component={SettingsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
