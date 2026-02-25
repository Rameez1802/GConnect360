import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { View, TouchableOpacity } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import ClassroomComplain from "./ClassroomComplain";
import RaiseComplain from "../Classroom/RaiseComplain";

import Classroom from "../ComplaintForms/Classroom";
import Parking from "./Parking";
import Harassment from "../ComplaintForms/Harassment";
import Canteen from "../ComplaintForms/Canteen";
import Transport from "../ComplaintForms/Transport";
import Academic from "../ComplaintForms/Academic";
import General from "../ComplaintForms/General";

import ActiveComplaints from "../Classroom/ActiveComplaints";
import PastComplaints from "../Classroom/PastComplaints";

const Stack = createNativeStackNavigator();

export default function ClassroomStack() {
  return (
    <Stack.Navigator
      screenOptions={{ headerShown: false }}>
      <Stack.Screen
        name="ClassroomHome"
        component={ClassroomComplain}
      />

      <Stack.Screen
        name="RaiseComplain"
        component={RaiseComplain}
        
      />

      <Stack.Screen
        name="Infrastructure"
        component={Classroom}
      />

      <Stack.Screen
        name="Parking"
        component={Parking}
      />

      <Stack.Screen
        name="Harassment"
        component={Harassment}
      />

      <Stack.Screen
        name="Canteen"
        component={Canteen}
      />

      <Stack.Screen
        name="Transport"
        component={Transport}
      />

      <Stack.Screen
        name="Academic"
        component={Academic}
      />

      <Stack.Screen
        name="General"
        component={General}
      />

      <Stack.Screen
        name="ActiveComplaints"
        component={ActiveComplaints}
      />

      <Stack.Screen
        name="PastComplaints"
        component={PastComplaints}
      />
    </Stack.Navigator>
  );
}

