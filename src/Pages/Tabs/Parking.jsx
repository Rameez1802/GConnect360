import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ActivityIndicator,
  Linking,
  Alert,
} from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import { BASE_URL } from "../../config/api";
import useTabHeaderTitle from '../../Components/useTabHeaderTitle'
import { useFocusEffect } from "@react-navigation/native";
import { useCallback } from "react";



export default function Parking({ navigation }) {
  const [vehicleNumber, setVehicleNumber] = useState("");
  const [vehicle, setVehicle] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useTabHeaderTitle(navigation, "Search Vehicle", true);

  useFocusEffect(
    useCallback(() => {
      return () => {
        setVehicle(null);
        setVehicleNumber("");
        setError("");
      };
    }, [])
  );


  const makeCall = (phone) => {
    if (!phone) return;

    Alert.alert(
      "Call Vehicle Owner",
      `Call ${phone}?`,
      [
        { text: "Cancel", style: "cancel" },
        { text: "Call", onPress: () => Linking.openURL(`tel:${phone}`) },
      ]
    );
  };

  const searchVehicle = async () => {
    if (!vehicleNumber.trim()) {
      setVehicle(null);
      setError("Enter vehicle number");
      return;
    }


    try {
      setLoading(true);
      setError("");
      setVehicle(null);

      const res = await fetch(
        `${BASE_URL}/vehicles/search?vehicleNumber=${vehicleNumber.trim()}`
      );

      if (!res.ok) throw new Error();

      const data = await res.json();
      setVehicle(data);
    } catch {
      setError("Vehicle not found in database");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      {/* SEARCH CARD */}
      <View style={styles.card}>
        <View style={styles.headerRow}>
          <View style={styles.iconBox}>
            <Icon name="car-outline" size={26} color="#fff" />
          </View>
          <Text style={styles.title}>Parking & Vehicles</Text>
        </View>

        <Text style={styles.searchLabel}>Search Vehicle by Number</Text>

        <TextInput
          style={styles.input}
          placeholder="Enter vehicle number"
          placeholderTextColor="#94A3B8"
          value={vehicleNumber}
          onChangeText={(t) => {
            const value = t.toUpperCase();
            setVehicleNumber(value);

            if (value.trim() === "") {
              setVehicle(null);
              setError("");
            }
          }}

        />

        <TouchableOpacity style={styles.searchBtn} onPress={searchVehicle}>
          <Icon name="search-outline" size={18} color="#fff" />
          <Text style={styles.searchText}>Search</Text>
        </TouchableOpacity>
      </View>

      {/* LOADING */}
      {loading && (
        <ActivityIndicator size="large" color="#2563EB" style={{ marginTop: 20 }} />
      )}

      {/* ERROR */}
      {error !== "" && <Text style={styles.errorText}>{error}</Text>}

      {/* VEHICLE DETAILS */}
      {vehicle && (
        <View style={styles.detailsCard}>
          <Text style={styles.detailsTitle}>Vehicle Details</Text>

          <DetailRow label="Vehicle Number" value={vehicle.vehicleNumber} />
          <DetailRow label="Owner Name" value={vehicle.ownerName} />
          <DetailRow label="Owner Type" value={vehicle.ownerType} />
          <DetailRow label="Vehicle Type" value={vehicle.vehicleType} />
          <DetailRow label="Vehicle Brand" value={vehicle.vehicleBrand} />

          {/* 📞 CONTACT ROW */}
          <View style={styles.contactRow}>
            <View>
              <Text style={styles.rowLabel}>Contact Number</Text>
              <Text style={styles.rowValue}>{vehicle.contactNumber}</Text>
            </View>

            <TouchableOpacity
              style={styles.callBtn}
              onPress={() => makeCall(vehicle.contactNumber)}
            >
              <Icon name="call-outline" size={22} color="#fff" />
            </TouchableOpacity>
          </View>

          <DetailRow label="Address" value={vehicle.address} />
        </View>
      )}
    </View>
  );
}

/* 🔹 NORMAL DETAIL ROW */
const DetailRow = ({ label, value }) => (
  <View style={styles.row}>
    <Text style={styles.rowLabel}>{label}</Text>
    <Text style={styles.rowValue}>{value || "-"}</Text>
  </View>
);


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    padding: 16,
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },

  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 18,
  },

  iconBox: {
    width: 46,
    height: 46,
    borderRadius: 14,
    backgroundColor: "#5DBB83",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },

  title: {
    fontSize: 20,
    fontWeight: "700",
    color: "#0F172A",
  },

  searchLabel: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 8,
  },

  input: {
    height: 48,
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    paddingHorizontal: 14,
    fontSize: 15,
    marginBottom: 12,
  },

  searchBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#2563EB",
    height: 48,
    borderRadius: 12,
  },

  searchText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "600",
    marginLeft: 6,
  },

  errorText: {
    marginTop: 16,
    color: "#DC2626",
    fontWeight: "600",
    textAlign: "center",
  },

  detailsCard: {
    marginTop: 20,
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },

  detailsTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 14,
  },

  row: {
    marginBottom: 12,
  },

  rowLabel: {
    fontSize: 13,
    color: "#64748B",
    fontWeight: "600",
  },

  rowValue: {
    fontSize: 15,
    fontWeight: "600",
    color: "#0F172A",
    marginTop: 2,
  },

  /* 📞 CONTACT ROW */
  contactRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#F1F5F9",
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
  },

  callBtn: {
    backgroundColor: "#16A34A",
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
  },
});
