import React from "react";
import { View, Text, Modal, TouchableOpacity, StyleSheet } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";

export default function ImagePickerModal({
  visible,
  onCamera,
  onGallery,
  onClose,
}) {
  return (
    <Modal transparent visible={visible} animationType="fade">
      <View style={styles.modalOverlay}>
        <View style={styles.modalBox}>

          <TouchableOpacity style={styles.optionBtn} onPress={onCamera}>
            <Icon name="camera-outline" size={20} />
            <Text style={styles.optionText}>Take Photo</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.optionBtn} onPress={onGallery}>
            <Icon name="image-outline" size={20} />
            <Text style={styles.optionText}>Choose from Gallery</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.optionBtn, { justifyContent: "center" }]}
            onPress={onClose}
          >
            <Text style={{ color: "red" }}>Cancel</Text>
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

  modalBox: {
    backgroundColor: "#FFFFFF",
    width: "80%",
    borderRadius: 14,
    padding: 16,
  },

  optionBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingVertical: 14,
  },

  optionText: {
    fontSize: 16,
    color: "#0F172A",
  },
});