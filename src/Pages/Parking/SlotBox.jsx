import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";

export default function SlotBox({ slot, onPress }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        styles.slot,
        slot.status === "occupied" && styles.occupied,
        {
          top: slot.top,
          left: slot.left,
          right: slot.right,
        },
      ]}
    >
      <Text style={styles.text}>
        {slot.status}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  slot: {
  position: "absolute",
  width: 207,
  height: 113,
  borderWidth: 2,
  borderColor: "green",
  backgroundColor: "rgba(0,255,0,0.2)",
  alignItems: "center",
  justifyContent: "center",
},
  occupied: {
    borderColor: "red",
    backgroundColor: "rgba(255,0,0,0.3)",
  },
  text: {
    fontSize: 10,
    fontWeight: "600",
  },
});