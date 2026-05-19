import React, {
  useState,
  useEffect,
} from "react";

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  ActivityIndicator,
  RefreshControl,

} from "react-native";

import Icon from "react-native-vector-icons/Ionicons";

import { BASE_URL } from "../../config/api";

import useTabHeaderTitle from "../../Components/useTabHeaderTitle";

export default function Parking({
  navigation,
}) {

  useTabHeaderTitle(
    navigation,
    "Parking",
    false
  );

  /* VEHICLE SEARCH */
  const [vehicleNumber, setVehicleNumber] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  /* PARKING AREAS */
  const [parkingAreas, setParkingAreas] =
    useState([]);

  const [areasLoading, setAreasLoading] =
    useState(true);

  const [refreshing, setRefreshing] =
    useState(false);

  /* FETCH AREAS */
  useEffect(() => {
    fetchParkingAreas();
  }, []);

  const fetchParkingAreas =
    async () => {

      try {

        if (!refreshing) {
          setAreasLoading(true);
        }

        const res = await fetch(
          `${BASE_URL}/parking/areas`
        );

        const data =
          await res.json();

        setParkingAreas(data);

      } catch (err) {

        console.log(err);

      } finally {

        setAreasLoading(false);
      }
    };

  const onRefresh = async () => {

    try {

      setRefreshing(true);

      await fetchParkingAreas();

    } finally {

      setRefreshing(false);
    }
  };

  /* SEARCH VEHICLE */
  const searchVehicle =
    async () => {

      if (!vehicleNumber.trim()) {

        setError(
          "Enter vehicle number"
        );

        return;
      }

      try {

        setLoading(true);

        setError("");

        const res = await fetch(
          `${BASE_URL}/vehicles/search?vehicleNumber=${vehicleNumber.trim()}`
        );

        if (!res.ok)
          throw new Error();

        const data =
          await res.json();

        navigation.navigate(
          "VehicleDetails",
          {
            vehicle: data,
          }
        );

      } catch {

        setError(
          "Vehicle not found"
        );

      } finally {

        setLoading(false);
      }
    };

  /* LOADING */
  if (areasLoading) {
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
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={
        false
      }
      contentContainerStyle={{
        paddingBottom: 30,
    }}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
          colors={["#2563EB"]}
        />
      }
    >

      {/* SEARCH CARD */}
      <View style={styles.searchCard}>

        <View style={styles.headerRow}>

          <View style={styles.iconBox}>
            <Icon
              name="search-outline"
              size={24}
              color="#fff"
            />
          </View>

          <Text style={styles.cardTitle}>
            Search Vehicle
          </Text>

        </View>

        <TextInput
          style={styles.input}
          placeholder="Enter Vehicle Number"
          placeholderTextColor="#94A3B8"
          value={vehicleNumber}
          onChangeText={(t) =>
            setVehicleNumber(
              t.toUpperCase()
            )
          }
        />

        <TouchableOpacity
          style={styles.searchBtn}
          onPress={searchVehicle}
        >

          <Icon
            name="search-outline"
            size={18}
            color="#fff"
          />

          <Text style={styles.searchText}>
            Search
          </Text>

        </TouchableOpacity>

        {loading && (
          <ActivityIndicator
            size="small"
            color="#2563EB"
            style={{
              marginTop: 12,
            }}
          />
        )}

        {error !== "" && (
          <Text style={styles.errorText}>
            {error}
          </Text>
        )}

      </View>

      {/* PARKING AREAS */}
      <Text style={styles.heading}>
        Parking Areas
      </Text>

      {parkingAreas.map((area) => (

        <View
          key={area._id}
          style={styles.card}
        >

          {/* TOP */}
          <View style={styles.cardTop}>

            <View style={styles.parkingIcon}>
              <Icon
                name="car-outline"
                size={24}
                color="#2563EB"
              />
            </View>

            <View style={{ flex: 1 }}>

              <Text style={styles.title}>
                {area.name}
              </Text>

              <Text style={styles.subtitle}>
                {area.available} / {area.total} Slots Available
              </Text>

            </View>

            <View style={styles.statusBox}>

              <Text style={styles.available}>
                {area.available}
              </Text>

              <Text style={styles.label}>
                Free
              </Text>

            </View>

          </View>

          {/* BUTTONS */}
          <View style={styles.buttonRow}>

            {/* VIEW SLOTS */}
            <TouchableOpacity
              style={styles.slotBtn}
              onPress={() =>
                navigation.navigate(
                  "ParkingSlots",
                  { area }
                )
              }
            >

              <Icon
                name="grid-outline"
                size={18}
                color="#2563EB"
              />

              <Text style={styles.slotBtnText}>
                View Slots
              </Text>

            </TouchableOpacity>

            {/* VIEW MAP */}
            <TouchableOpacity
              style={styles.mapBtn}
              onPress={() =>
                navigation.navigate(
                  "ParkingMap",
                  { area }
                )
              }
            >

              <Icon
                name="map-outline"
                size={18}
                color="#fff"
              />

              <Text style={styles.mapBtnText}>
                View Map
              </Text>

            </TouchableOpacity>

          </View>

        </View>
      ))}
    </ScrollView>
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

  heading: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 16,
    color: "#0F172A",
  },

  /* SEARCH */
  searchCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 16,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },

  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
  },

  iconBox: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: "#2563EB",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#0F172A",
  },

  input: {
    height: 50,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 14,
    paddingHorizontal: 14,
    marginBottom: 14,
    backgroundColor: "#fff",
  },

  searchBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#2563EB",
    height: 50,
    borderRadius: 14,
  },

  searchText: {
    color: "#fff",
    fontWeight: "600",
    marginLeft: 6,
  },

  errorText: {
    color: "#DC2626",
    marginTop: 10,
    textAlign: "center",
    fontWeight: "600",
  },

  /* CARD */
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 16,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    elevation:2
  },

  cardTop: {
    flexDirection: "row",
    alignItems: "center",
  },

  parkingIcon: {
    width: 52,
    height: 52,
    borderRadius: 14,
    backgroundColor: "#E0EDFF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
  },

  title: {
    fontSize: 16,
    fontWeight: "700",
    color: "#0F172A",
  },

  subtitle: {
    fontSize: 13,
    color: "#64748B",
    marginTop: 2,
  },

  statusBox: {
    alignItems: "center",
    backgroundColor: "#DCFCE7",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 12,
  },

  available: {
    fontSize: 18,
    fontWeight: "700",
    color: "#16A34A",
  },

  label: {
    fontSize: 11,
    color: "#16A34A",
  },

  /* BUTTONS */
  buttonRow: {
    flexDirection: "row",
    marginTop: 18,
    gap: 10,
  },

  slotBtn: {
    flex: 1,
    height: 46,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#2563EB",
    backgroundColor: "#EFF6FF",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },

  slotBtnText: {
    color: "#2563EB",
    fontWeight: "600",
    marginLeft: 6,
  },

  mapBtn: {
    flex: 1,
    height: 46,
    borderRadius: 12,
    backgroundColor: "#2563EB",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },

  mapBtnText: {
    color: "#fff",
    fontWeight: "600",
    marginLeft: 6,
  },
});