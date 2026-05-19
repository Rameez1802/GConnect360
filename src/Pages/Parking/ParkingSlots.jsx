import React, {
    useEffect,
    useMemo,
    useState,
} from "react";

import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    FlatList,
    ActivityIndicator,
} from "react-native";

import Icon from "react-native-vector-icons/Ionicons";
import AsyncStorage from "@react-native-async-storage/async-storage";

import { BASE_URL } from "../../config/api";

import useTabHeaderTitle from "../../Components/useTabHeaderTitle";

export default function ParkingSlots({
    navigation,
    route,
}) {

    const { area } = route.params;

    const [slots, setSlots] =
        useState([]);

    const [loading, setLoading] =
        useState(true);

    const [selectedTab, setSelectedTab] =
        useState("All");

    const [userRole, setUserRole] =
        useState("");

    useTabHeaderTitle(
        navigation,
        "Parking Slots",
        true
    );

    /* FETCH DATA */
    useEffect(() => {

        fetchSlots();

        loadUser();

    }, []);

    /* LOAD USER */
    const loadUser = async () => {

        const user =
            await AsyncStorage.getItem(
                "user"
            );

        const parsed =
            JSON.parse(user);

        setUserRole(parsed?.role);
    };

    /* FETCH SLOTS */
    const fetchSlots = async () => {

        try {

            const res = await fetch(
                `${BASE_URL}/parking/areas/${area._id}`
            );

            const data =
                await res.json();

            setSlots(data.slots);

        } catch (err) {

            console.log(err);

        } finally {

            setLoading(false);
        }
    };

    /* UPDATE SLOT STATUS */
    const updateSlotStatus = async (
        slot
    ) => {

        try {

            const newStatus =
                slot.status === "vacant"
                    ? "occupied"
                    : "vacant";

            const res = await fetch(

                `${BASE_URL}/parking/areas/${area._id}/slots/${slot._id}`,

                {
                    method: "PUT",

                    headers: {
                        "Content-Type":
                            "application/json",
                    },

                    body: JSON.stringify({
                        status: newStatus,
                    }),
                }
            );

            if (!res.ok) {

                throw new Error(
                    "Failed to update slot"
                );
            }

            /* UPDATE UI */
            setSlots((prev) =>

                prev.map((s) =>

                    s._id === slot._id
                        ? {
                            ...s,
                            status: newStatus,
                        }
                        : s
                )
            );

        } catch (err) {

            console.log(err);
        }
    };

    /* FILTER */
    const filteredSlots = useMemo(() => {

        if (selectedTab === "Available") {

            return slots.filter(
                (slot) =>
                    slot.status === "vacant"
            );
        }

        if (selectedTab === "Occupied") {

            return slots.filter(
                (slot) =>
                    slot.status === "occupied"
            );
        }

        return slots;

    }, [selectedTab, slots]);

    /* LOADER */
    if (loading) {

        return (

            <View style={styles.loader}>

                <ActivityIndicator
                    size="large"
                    color="#2563EB"
                />

            </View>
        );
    }

    return (

        <View style={styles.container}>

            {/* HEADER */}
            <View style={styles.header}>

                <View>

                    <Text style={styles.heading}>
                        {area.name}
                    </Text>

                    <Text style={styles.subHeading}>
                        Parking Slots
                    </Text>

                </View>

                <View style={styles.countBox}>

                    <Text style={styles.count}>

                        {selectedTab === "All"

                            ? slots.length

                            : filteredSlots.length}

                    </Text>

                    <Text style={styles.countLabel}>

                        {selectedTab === "All"

                            ? "Total"

                            : selectedTab}

                    </Text>

                </View>

            </View>

            {/* FILTERS */}
            <View style={styles.pillRow}>

                {[
                    "All",
                    "Available",
                    "Occupied",
                ].map((item) => (

                    <TouchableOpacity
                        key={item}

                        style={[
                            styles.pill,

                            selectedTab === item &&
                            styles.activePill,
                        ]}

                        onPress={() =>
                            setSelectedTab(item)
                        }
                    >

                        <Text
                            style={[
                                styles.pillText,

                                selectedTab === item &&
                                styles.activePillText,
                            ]}
                        >

                            {item}

                        </Text>

                    </TouchableOpacity>
                ))}

            </View>

            {/* SLOT LIST */}
            <FlatList
                data={filteredSlots}

                keyExtractor={(item, index) =>
                    index.toString()
                }

                showsVerticalScrollIndicator={
                    false
                }

                contentContainerStyle={{
                    paddingBottom: 30,
                }}

                renderItem={({ item }) => (

                    <View
                        style={[
                            styles.slotCard,

                            item.status === "vacant"
                                ? styles.availableBorder
                                : styles.occupiedBorder,
                        ]}
                    >

                        {/* TOP */}
                        <View style={styles.topRow}>

                            {/* LEFT */}
                            <View style={styles.leftSection}>

                                <View
                                    style={[
                                        styles.iconCircle,

                                        item.status === "vacant"
                                            ? styles.greenCircle
                                            : styles.redCircle,
                                    ]}
                                >

                                    <Icon
                                        name="car-outline"
                                        size={24}
                                        color="#fff"
                                    />

                                </View>

                                <View style={{ marginLeft: 14 }}>

                                    <Text style={styles.slotNumber}>
                                        {item.slotNumber}
                                    </Text>

                                    <Text style={styles.slotLabel}>
                                        Parking Slot
                                    </Text>

                                </View>

                            </View>

                            {/* STATUS */}
                            <View
                                style={[
                                    styles.statusBadge,

                                    item.status === "vacant"
                                        ? styles.availableBadge
                                        : styles.occupiedBadge,
                                ]}
                            >

                                <Text
                                    style={[
                                        styles.badgeText,

                                        item.status === "vacant"
                                            ? styles.availableText
                                            : styles.occupiedText,
                                    ]}
                                >

                                    {item.status === "vacant"
                                        ? "Available"
                                        : "Occupied"}

                                </Text>

                            </View>

                        </View>

                        {/* ACTION BUTTON */}
                        {userRole === "Security Guard"  && (

                                <TouchableOpacity
                                    style={[
                                        styles.actionBtn,

                                        item.status === "vacant"
                                            ? styles.occupiedBtn
                                            : styles.availableBtn,
                                    ]}

                                    onPress={() =>
                                        updateSlotStatus(item)
                                    }
                                >

                                    <Icon
                                        name={
                                            item.status === "vacant"
                                                ? "close-circle-outline"
                                                : "checkmark-circle-outline"
                                        }

                                        size={18}

                                        color="#fff"
                                    />

                                    <Text
                                        style={[
                                            styles.actionText,
                                            {
                                                marginLeft: 8,
                                            },
                                        ]}
                                    >

                                        {item.status === "vacant"
                                            ? "Mark as Occupied"
                                            : "Mark as Available"}

                                    </Text>

                                </TouchableOpacity>
                            )}

                    </View>
                )}
            />

        </View>
    );
}

const styles = StyleSheet.create({

    loader: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },

    container: {
        flex: 1,
        backgroundColor: "#F8FAFC",
        padding: 16,
    },

    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 22,
    },

    heading: {
        fontSize: 24,
        fontWeight: "700",
        color: "#0F172A",
    },

    subHeading: {
        fontSize: 14,
        color: "#64748B",
        marginTop: 2,
    },

    countBox: {
        backgroundColor: "#EFF6FF",
        width:70,
        borderRadius: 14,
        paddingVertical: 10,
        alignItems: "center",
        elevation: 2,
    },

    count: {
        fontSize: 20,
        fontWeight: "700",
        color: "#2563EB",
    },

    countLabel: {
        fontSize: 11,
        color: "#2563EB",
    },

    pillRow: {
        flexDirection: "row",
        marginBottom: 20,
        gap: 10,
    },

    pill: {
        paddingVertical: 10,
        paddingHorizontal: 18,
        borderRadius: 30,
        backgroundColor: "#E2E8F0",
    },

    activePill: {
        backgroundColor: "#2563EB",
    },

    pillText: {
        color: "#475569",
        fontWeight: "600",
    },

    activePillText: {
        color: "#fff",
    },

    slotCard: {
        backgroundColor: "#FFFFFF",
        borderRadius: 22,
        padding: 18,
        marginBottom: 16,

        borderWidth: 1.5,

        shadowColor: "#000",
        shadowOpacity: 0.05,
        shadowRadius: 10,

        shadowOffset: {
            width: 0,
            height: 4,
        },

        elevation: 3,
    },

    availableBorder: {
        borderColor: "#22C55E",
    },

    occupiedBorder: {
        borderColor: "#EF4444",
    },

    topRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },

    leftSection: {
        flexDirection: "row",
        alignItems: "center",
    },

    iconCircle: {
        width: 56,
        height: 56,
        borderRadius: 28,
        justifyContent: "center",
        alignItems: "center",
    },

    greenCircle: {
        backgroundColor: "#22C55E",
    },

    redCircle: {
        backgroundColor: "#EF4444",
    },

    statusBadge: {
        paddingVertical: 8,
        paddingHorizontal: 14,
        borderRadius: 30,
        elevation: 1,
    },

    availableBadge: {
        backgroundColor: "#DCFCE7",
    },

    occupiedBadge: {
        backgroundColor: "#FEE2E2",
    },

    badgeText: {
        fontSize: 12,
        fontWeight: "700",
    },

    availableText: {
        color: "#16A34A",
    },

    occupiedText: {
        color: "#DC2626",
    },

    slotNumber: {
        fontSize: 24,
        fontWeight: "700",
        color: "#0F172A",
    },

    slotLabel: {
        fontSize: 13,
        color: "#64748B",
        marginTop: 2,
    },

    actionBtn: {
        marginTop: 18,

        height: 52,

        borderRadius: 16,

        flexDirection: "row",

        alignItems: "center",

        justifyContent: "center",

        shadowColor: "#000",

        shadowOpacity: 0.08,

        shadowRadius: 6,

        shadowOffset: {
            width: 0,
            height: 3,
        },

        elevation: 3,
    },

    availableBtn: {
        backgroundColor: "#16A34A",
    },

    occupiedBtn: {
        backgroundColor: "#EF4444",
    },

    actionText: {
        color: "#fff",
        fontWeight: "700",
        fontSize: 15,
    },
});