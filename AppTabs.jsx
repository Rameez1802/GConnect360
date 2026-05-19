import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { getFocusedRouteNameFromRoute } from "@react-navigation/native";
import Dashboard from "./src/Pages/Tabs/Dashboard";
import ClassroomStack from "./src/Pages/Tabs/ClassroomStack";
import LostItemStack from "./src/Pages/Tabs/LostItemStack";
import Settings from "./src/Pages/Tabs/Settings";
import TabPill from "./TabPill";
import ParkingStack from "./src/Pages/Tabs/ParkingStack";


const Tab = createBottomTabNavigator();

export default function AppTabs() {
    return (
        <Tab.Navigator
            screenOptions={{
                headerStyle: { height: 100 },
                headerTitleAlign: "center",
                tabBarShowLabel: false,
                tabBarStyle: { height: 90, paddingTop: 20 },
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
                        headerTitle: "Complaints",
                        headerLeft: null,
                        tabBarStyle: hideTabBar
                            ? { display: "none" }
                            : { height: 90, paddingTop: 20 },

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
                        headerTitle: "Lost & Found Items",
                        headerLeft: null,
                        tabBarStyle: hideTabBar
                            ? { display: "none" }
                            : { height: 90, paddingTop: 20 },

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

            {/* Parking */}
            {/* Parking */}
            <Tab.Screen
                name="Parking"
                component={ParkingStack}

                options={({ route }) => {

                    const routeName =
                        getFocusedRouteNameFromRoute(route)
                        ?? "ParkingHome";

                    const hideTabBar =
                        routeName !== "ParkingHome";

                    return {

                        headerShown: true,

                        headerTitle: "Parking",

                        headerLeft: null,

                        tabBarStyle: hideTabBar
                            ? { display: "none" }
                            : {
                                height: 90,
                                paddingTop: 20,
                            },

                        tabBarIcon: ({ focused }) => (
                            <TabPill
                                focused={focused}
                                icon="car-outline"
                                label="Parking"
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
