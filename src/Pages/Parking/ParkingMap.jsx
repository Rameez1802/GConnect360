import React, { useEffect, useState } from "react";
import {
  View,
  Image,
  StyleSheet,
  Modal,
  Text,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import SlotBox from "./SlotBox";
import { useRoute, useNavigation } from "@react-navigation/native";
import { BASE_URL } from "../../config/api";
import useTabHeaderTitle from "../../Components/useTabHeaderTitle";

export default function ParkingMap() {

  const [slots, setSlots] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [loading, setLoading] = useState(true);
  const [userRole, setUserRole] = useState("");
  const route = useRoute();
  const navigation = useNavigation();

  const area = route?.params?.area;

  useTabHeaderTitle(
          navigation,
          "Parking Map",
          true
      );

  /* FETCH USER */
  useEffect(() => {
    loadUser();
    fetchSlots();
  }, []);

  /* LOAD USER */
  const loadUser = async () => {
    const user =
      await AsyncStorage.getItem(
        "user"
      );
    const parsed = JSON.parse(user);
    setUserRole(parsed?.role);
  };

  /* FETCH SLOTS */
  const fetchSlots = async () => {
    try {
      const res = await fetch(
        `${BASE_URL}/parking/areas/${area._id}`
      );
      const data = await res.json();

      /* ADD STATIC POSITIONS */
      const positionedSlots = data.slots.map((slot, index) => ({
            ...slot,

            top: `${
              6.3 + index * 13
            }%`,
            right: "3%",
          })
        );
      setSlots(positionedSlots);
    } 
    catch (err) {
      console.log(err);
    } 
    finally {
      setLoading(false);
    }
  };

  /* SLOT CLICK */
  const handleSlotPress = ( slot ) => {

    /* STUDENTS CAN ONLY VIEW */
    if (userRole !== "Security Guard") {
      return;
    }
    setSelectedSlot(slot);
  };

  /* UPDATE SLOT */
  const updateSlotStatus =
    async () => {
      try {
        const newStatus = selectedSlot.status === "vacant" ? "occupied": "vacant";
        const res = await fetch(`${BASE_URL}/parking/areas/${area._id}/slots/${selectedSlot._id}`,
          {
            method: "PUT",
            headers: {
              "Content-Type":
                "application/json",
            },

            body: JSON.stringify({ status: newStatus }),
          }
        );
        if (!res.ok) {
          throw new Error( "Failed to update" );
        }
        /* UPDATE UI */
        setSlots((prev) =>
          prev.map((s) =>

            s._id ===
            selectedSlot._id
              ? {
                  ...s,
                  status: newStatus,
                }
              : s
          )
        );
        setSelectedSlot(null);
      } 
      catch (err) {
        console.log(err);
      }
    };

  /* LOADER */
  if (loading) {

    return (

      <View style={styles.loader}>
        <ActivityIndicator
          size="large"
          color="#fff"
        />

      </View>
    );
  }

  return (

    <View style={styles.container}>
      {/* MAP IMAGE */}
      <Image
        source={require("../../assets/image.png")}
        style={styles.image}
      />

      {/* SLOTS */}
      {slots.map((slot) => (

        <SlotBox
          key={slot._id}
          slot={slot}
          onPress={() =>
            handleSlotPress(slot)
          }
        />
      ))}

      {/* MODAL */}
      <Modal
        visible={ selectedSlot !== null}
        transparent
        animationType="fade"
      >

        <View style={styles.overlay}>
          <View style={styles.modalBox}>
            <Text style={styles.title}>
              {selectedSlot?.status === "vacant" ? "Park Vehicle" : "Remove Vehicle"}
            </Text>
            <Text style={styles.message}>
              {selectedSlot?.status === "vacant" ? "Do you want to mark this slot as occupied?" : "Do you want to mark this slot as available?"}
            </Text>
            <View style={styles.buttons}>
              <TouchableOpacity
                style={styles.cancel}
                onPress={() =>
                  setSelectedSlot(null)
                }
              >
                <Text style={styles.btnText}>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={ selectedSlot?.status === "vacant" ? styles.park : styles.available }
                onPress={
                  updateSlotStatus
                }
              >
                <Text style={styles.btnText}>
                  {selectedSlot?.status ===
                  "vacant" ? "Park" : "Make Available"}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({

  loader: {
    flex: 1,
    backgroundColor: "#000",
    justifyContent: "center",
    alignItems: "center",
  },

  container: {
    flex: 1,
    backgroundColor: "#000",
  },

  image: {
    position: "absolute",
    width: "100%",
    height: "100%",
  },

  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },

  modalBox: {
    width: "82%",
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 24,
  },

  title: {
    fontSize: 20,
    fontWeight: "700",
    color: "#0F172A",
    marginBottom: 10,
  },

  message: {
    fontSize: 14,
    color: "#64748B",
    lineHeight: 22,
    marginBottom: 24,
  },

  buttons: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  cancel: {
    backgroundColor: "#EF4444",
    flex: 1,
    marginRight: 8,
    height: 50,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
  },

  park: {
    backgroundColor: "#16A34A",
    flex: 1,
    marginLeft: 8,
    height: 50,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
  },

  available: {
    backgroundColor: "#2563EB",
    flex: 1,
    marginLeft: 8,
    height: 50,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
  },

  btnText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 15,
  },

});