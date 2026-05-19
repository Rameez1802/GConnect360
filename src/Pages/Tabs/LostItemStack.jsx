import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LostItem from './LostItem';
import ReportLost from '../LostItem/ReportLost'
import ViewFound from '../LostItem/ViewFound'
import ViewLost from '../LostItem/ViewLost'



const Stack = createNativeStackNavigator();

export default function LostItemStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen
        name="LostItemHome"
        component={LostItem}
      />

      <Stack.Screen
        name="ReportLost"
        component={ReportLost}
      />

      <Stack.Screen
        name="ViewLost"
        component={ViewLost}
      />

      <Stack.Screen
        name="ViewFound"
        component={ViewFound}
      />
    </Stack.Navigator>
  );
}
