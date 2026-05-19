import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Parking from '../Tabs/Parking';       
import ParkingMap from '../Parking/ParkingMap'
import VehicleDetails from "../Parking/VehicleDetails";
import ParkingSlots from "../Parking/ParkingSlots"

const Stack = createNativeStackNavigator();

export default function ParkingStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="ParkingHome" component={Parking} />
      <Stack.Screen name="ParkingMap" component={ParkingMap} />
      <Stack.Screen name="VehicleDetails" component={VehicleDetails}/>
      <Stack.Screen name="ParkingSlots" component = {ParkingSlots}/>

    </Stack.Navigator>
  );
}