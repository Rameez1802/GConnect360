import React from "react";
import { Modal, View, Text, TouchableOpacity, StyleSheet } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";

export default function DropdownModal({
  visible,
  items,
  selected,
  onSelect,
  onClose,
}) {
  return (
    <Modal transparent visible={visible} animationType="fade">
      <TouchableOpacity style={styles.overlay} activeOpacity={1} onPress={onClose}>
        <View style={styles.dropdown}>
          {items.map((item) => (
            <TouchableOpacity
              key={item}
              style={styles.dropdownItem}
              onPress={() => onSelect(item)}
            >
              <Text
                style={[
                  styles.dropdownText,
                  item === selected && styles.activeText,
                ]}
              >
                {item}
              </Text>

              {item === selected && (
                <Icon name="checkmark" size={18} color="#2563EB" />
              )}
            </TouchableOpacity>
          ))}
        </View>
      </TouchableOpacity>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.3)",
    justifyContent: "center",
    alignItems: "center",
  },

  dropdown: {
    width: "85%",
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    paddingVertical: 8,
  },

  dropdownItem: {
    paddingVertical: 14,
    paddingHorizontal: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  dropdownText: {
    fontSize: 16,
    color: "#0F172A",
  },

  activeText: {
    fontWeight: "700",
    color: "#2563EB",
  },
});