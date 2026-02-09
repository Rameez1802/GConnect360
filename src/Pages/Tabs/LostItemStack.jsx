import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LostItem from './LostItem';
import ReportLost from '../LostItem/ReportLost'
import ViewFound from '../LostItem/ViewFound'
import ViewLost from '../LostItem/ViewLost'
import { View, TouchableOpacity } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";


const Stack = createNativeStackNavigator();

export default function LostItemStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="LostItemHome"
        component={LostItem}
        options={{ headerTitle: "Lost Items" }}
      />

      <Stack.Screen
        name="ReportLost"
        component={ReportLost}
        options={{ title: "Report Lost Item" }}
      />

      <Stack.Screen
        name="ViewLost"
        component={ViewLost}
        options={{ title: "Lost Item Reports" }}
      />

      <Stack.Screen
        name="ViewFound"
        component={ViewFound}
        options={{ title: "Found Item Reports" }}
      />
    </Stack.Navigator>
  );
}
