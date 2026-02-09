import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { View, TouchableOpacity } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import ClassroomComplain from "./ClassroomComplain";
import RaiseComplain from "../Classroom/RaiseComplain";

import Classroom from "../ComplaintForms/Classroom";
import Parking from "../ComplaintForms/Parking";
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
    <Stack.Navigator>
      <Stack.Screen
        name="ClassroomHome"
        component={ClassroomComplain}
        options={{ headerTitle: "Complaints" }}
      />

      <Stack.Screen
        name="RaiseComplain"
        component={RaiseComplain}
        options={{ title: "Raise Complaint" }}
      />

      <Stack.Screen
        name="Classroom"
        component={Classroom}
        options={{ title: "Classroom Complaint" }}
      />

      <Stack.Screen
        name="Parking"
        component={Parking}
        options={{ title: "Vehicle Search" }}
      />

      <Stack.Screen
        name="Harassment"
        component={Harassment}
        options={{ title: "Harassment Complaint" }}
      />

      <Stack.Screen
        name="Canteen"
        component={Canteen}
        options={{ title: "University Mess Complaint" }}
      />

      <Stack.Screen
        name="Transport"
        component={Transport}
        options={{ title: "Transportation Complaint" }}
      />

      <Stack.Screen
        name="Academic"
        component={Academic}
        options={{ title: "Academic Complaint" }}
      />

      <Stack.Screen
        name="General"
        component={General}
        options={{ title: "General Complaint" }}
      />

      <Stack.Screen
        name="ActiveComplaints"
        component={ActiveComplaints}
        options={{ title: "Active Complaints" }}
      />

      <Stack.Screen
        name="PastComplaints"
        component={PastComplaints}
        options={{ title: "Past Complaints" }}
      />
    </Stack.Navigator>
  );
}

