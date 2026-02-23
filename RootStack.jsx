import React, { useContext } from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import AppTabs from "./AppTabs";
import SignUp from "./src/Pages/Auth/SignUp"
import Login from "./src/Pages/Auth/Login";
import Otp from "./src/Pages/Auth/Otp";
import SetupAuthenticator from "./src/Pages/Auth/SetupAuthenticator"

import { UserContext } from "./src/context/UserContext";

const Stack = createNativeStackNavigator();

export default function RootStack() {
  const { user, loading } = useContext(UserContext);

  // ⏳ WAIT until AsyncStorage is checked
  if (loading) {
    return null; // you can replace with splash screen later
  }

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {/* 🔐 NOT LOGGED IN */}
      {!user ? (
        <>
          
          <Stack.Screen name="Login" component={Login} />
          <Stack.Screen name = "SignUp" component={SignUp}/>
          <Stack.Screen name="Otp" component={Otp} />
          <Stack.Screen name="SetupAuthenticator" component={SetupAuthenticator} />
        </>
      ) : (
        <>
          {/* ✅ LOGGED IN */}
          <Stack.Screen name="Tabs" component={AppTabs} />

        </>
      )}
    </Stack.Navigator>
  );
}
