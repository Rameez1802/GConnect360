import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { getFocusedRouteNameFromRoute } from "@react-navigation/native";
import Icon from "react-native-vector-icons/Ionicons";
import { View, TouchableOpacity } from "react-native";
import Dashboard from "./src/Pages/Tabs/Dashboard";
import ClassroomStack from "./src/Pages/Tabs/ClassroomStack";
import LostItemStack from "./src/Pages/Tabs/LostItemStack";
import Settings from "./src/Pages/Tabs/Settings";
import TabPill from "./TabPill";
import Notifications from "./src/Pages/Notifications";


const Tab = createBottomTabNavigator();


export default function AppTabs() {
    return (
        <Tab.Navigator
            screenOptions={{
                headerStyle: { height: 106 },
                tabBarShowLabel: false,
                tabBarStyle: { height: 100, paddingTop: 20 },
            }}
        >
            {/* DASHBOARD */}
            <Tab.Screen
                name="Dashboard"
                component={Dashboard}
                options={() => ({
                    tabBarIcon: ({ focused }) => (
                        <TabPill
                            focused={focused}
                            icon="grid-outline"
                            label="Dashboard"
                        />
                    ),
                })}
            />

            {/* CLASSROOM */}
            <Tab.Screen
                name="Classroom"
                component={ClassroomStack}
                options={({ route }) => {
                    const routeName =
                        getFocusedRouteNameFromRoute(route) ?? "ClassroomHome";

                    const hideTabBar = routeName !== "ClassroomHome";

                    return {
                        headerShown: false,
                        tabBarStyle: hideTabBar
                            ? { display: "none" }
                            : { height: 100, paddingTop: 20 },

                        tabBarIcon: ({ focused }) => (
                            <TabPill
                                focused={focused}
                                icon="alert-circle-outline"
                                label="Complaints"
                            />
                        ),
                    };
                }}
            />

            {/* LOST ITEM */}
            <Tab.Screen
                name="LostItem"
                component={LostItemStack}
                options={({ route }) => {
                    const routeName =
                        getFocusedRouteNameFromRoute(route) ?? "LostItemHome";

                    const hideTabBar = routeName !== "LostItemHome";

                    return {
                        headerShown: false,
                        tabBarStyle: hideTabBar
                            ? { display: "none" }
                            : { height: 100, paddingTop: 20 },

                        tabBarIcon: ({ focused }) => (
                            <TabPill
                                focused={focused}
                                icon="search-outline"
                                label="Lost Item"
                            />
                        ),
                    };
                }}
            />

            {/* SETTINGS */}
            <Tab.Screen
                name="Settings"
                component={Settings}
                options={() => ({
                    tabBarIcon: ({ focused }) => (
                        <TabPill
                            focused={focused}
                            icon="settings-outline"
                            label="Settings"
                        />
                    ),
                })}
            />
        </Tab.Navigator>
    );
}
