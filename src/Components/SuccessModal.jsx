import React from "react";
import { View, Text, Modal, TouchableOpacity, StyleSheet } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";

export default function SuccessModal({
  visible,
  title = "Success",
  message = "Action completed successfully",
  buttonText = "Done",
  onClose,
}) {
  return (
    <Modal
      transparent
      visible={visible}
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.successCard}>

          <Icon name="checkmark-circle" size={64} color="#16A34A" />

          <Text style={styles.successTitle}>{title}</Text>

          <Text style={styles.successSubtitle}>{message}</Text>

          <TouchableOpacity style={styles.successBtn} onPress={onClose}>
            <Text style={styles.successBtnText}>{buttonText}</Text>
          </TouchableOpacity>

        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
  },

  successCard: {
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 24,
    alignItems: "center",
    width: "85%",
  },

  successTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#0F172A",
    marginTop: 10,
    marginBottom: 6,
  },

  successSubtitle: {
    fontSize: 14,
    color: "#64748B",
    textAlign: "center",
    marginBottom: 20,
  },

  successBtn: {
    backgroundColor: "#2563EB",
    borderRadius: 14,
    paddingVertical: 12,
    paddingHorizontal: 32,
  },

  successBtnText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});