import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Linking,
  Alert,
  ScrollView,
  StatusBar,
} from "react-native";

import Icon from "react-native-vector-icons/Ionicons";
import useTabHeaderTitle from "../../Components/useTabHeaderTitle";
import { SafeAreaView } from "react-native-safe-area-context";

export default function VehicleDetails({ navigation, route }) {
  const { vehicle } = route.params;

  useTabHeaderTitle(navigation, "Vehicle Details", true);

  const makeCall = (phone) => {
    Alert.alert(
      "Call Vehicle Owner",
      `Call ${phone}?`,
      [
        { text: "Cancel", style: "cancel" },
        { text: "Call", onPress: () => Linking.openURL(`tel:${phone}`) },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#F8FAFC"
      />

      <ScrollView
        style={styles.container}
        contentContainerStyle={{ paddingBottom: 30 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.card}>
          {/* HEADER */}
          <View style={styles.headerRow}>
            <View style={styles.iconBox}>
              <Icon name="car-outline" size={24} color="#fff" />
            </View>

            <View>
              <Text style={styles.heading}>Vehicle Details</Text>
              <Text style={styles.subHeading}>
                Registered Vehicle Information
              </Text>
            </View>
          </View>

          <DetailRow
            label="Vehicle Number"
            value={vehicle.vehicleNumber}
          />

          <DetailRow
            label="Owner Name"
            value={vehicle.ownerName}
          />

          <DetailRow
            label="Owner Type"
            value={vehicle.ownerType}
          />

          <DetailRow
            label="Vehicle Type"
            value={vehicle.vehicleType}
          />

          <DetailRow
            label="Vehicle Brand"
            value={vehicle.vehicleBrand}
          />

          {/* CONTACT */}
          <View style={styles.contactRow}>
            <View>
              <Text style={styles.rowLabel}>
                Contact Number
              </Text>

              <Text style={styles.rowValue}>
                {vehicle.contactNumber}
              </Text>
            </View>

            <TouchableOpacity
              style={styles.callBtn}
              onPress={() =>
                makeCall(vehicle.contactNumber)
              }
            >
              <Icon
                name="call-outline"
                size={22}
                color="#fff"
              />
            </TouchableOpacity>
          </View>

          <DetailRow
            label="Address"
            value={vehicle.address}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

/* 🔹 DETAIL ROW */
const DetailRow = ({ label, value }) => (
  <View style={styles.row}>
    <Text style={styles.rowLabel}>{label}</Text>

    <Text style={styles.rowValue}>
      {value || "-"}
    </Text>
  </View>
);

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },

  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 12,
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    padding: 18,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },

  /* HEADER */
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 24,
  },

  iconBox: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: "#2563EB",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
  },

  heading: {
    fontSize: 22,
    fontWeight: "700",
    color: "#0F172A",
  },

  subHeading: {
    fontSize: 13,
    color: "#64748B",
    marginTop: 2,
  },

  /* DETAIL ROW */
  row: {
    marginBottom: 18,
    borderBottomWidth: 1,
    borderBottomColor: "#F1F5F9",
    paddingBottom: 12,
  },

  rowLabel: {
    fontSize: 13,
    color: "#64748B",
    fontWeight: "600",
  },

  rowValue: {
    fontSize: 16,
    fontWeight: "600",
    color: "#0F172A",
    marginTop: 4,
  },

  /* CONTACT */
  contactRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#F8FAFC",
    borderRadius: 14,
    padding: 14,
    marginBottom: 18,
  },

  callBtn: {
    backgroundColor: "#16A34A",
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: "center",
    justifyContent: "center",
  },
});