import React, { useCallback, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  Modal,
  TouchableOpacity,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import Icon from "react-native-vector-icons/Ionicons";
import { BASE_URL } from "../../config/api";

/* 🔹 ITEM CARD */
const ItemCard = ({ item, onPress }) => (
  <TouchableOpacity
    style={styles.itemCardHorizontal}
    activeOpacity={0.85}
    onPress={() => onPress(item)}
  >
    {/* LEFT CONTENT */}
    <View style={styles.leftContent}>
      <Text style={styles.itemTitle}>{item.title}</Text>
      <Text style={styles.itemDesc} numberOfLines={2}>
        {item.description}
      </Text>

      <View style={styles.meta}>
        <Meta icon="location-outline" text={item.location} />
        <Meta
          icon="calendar-outline"
          text={new Date(item.createdAt).toDateString()}
        />
      </View>
    </View>

    {/* RIGHT IMAGE */}
    <View style={styles.itemImageRight}>
      {item.image ? (
        <Image source={{ uri: item.image }} style={styles.image} />
      ) : (
        <Icon name="image-outline" size={28} color="#94A3B8" />
      )}
    </View>

    {/* STATUS */}
    <View style={[styles.statusBadge, styles.found]}>
      <Text style={[styles.statusText, { color: "#16A34A" }]}>
        {item.status}
      </Text>
    </View>
  </TouchableOpacity>
);

/* 🔹 META ROW */
const Meta = ({ icon, text }) => (
  <View style={styles.metaRow}>
    <Icon name={icon} size={16} color="#64748B" />
    <Text style={styles.metaText}>{text}</Text>
  </View>
);

export default function ViewFound() {

  const [items, setItems] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);

  useFocusEffect(
    useCallback(() => {
      fetchFoundItems();
    }, [])
  );

  const fetchFoundItems = async () => {
    try {
      const res = await fetch(`${BASE_URL}/lost-items/found`);
      const data = await res.json();
      setItems(data);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {items.map(item => (
          <ItemCard
            key={item._id}
            item={item}
            onPress={setSelectedItem}
          />
        ))}
      </ScrollView>

      {/* 🔹 POPUP MODAL */}
      <Modal visible={!!selectedItem} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>

            {/* CLOSE */}
            <TouchableOpacity
              style={styles.closeBtn}
              onPress={() => setSelectedItem(null)}
            >
              <Icon name="close" size={22} />
            </TouchableOpacity>

            {/* IMAGE */}
            {selectedItem?.image && (
              <Image
                source={{ uri: selectedItem.image }}
                style={styles.modalImage}
              />
            )}

            {/* DETAILS */}
            <Text style={styles.modalTitle}>{selectedItem?.title}</Text>

            <Text style={styles.modalText}>
              📍 Location: {selectedItem?.location}
            </Text>

            <Text style={styles.modalText}>
              📅 Date: {new Date(selectedItem?.createdAt).toDateString()}
            </Text>

            <Text style={styles.modalDesc}>
              📝 {selectedItem?.description}
            </Text>

            <View style={styles.divider} />

            <Text style={styles.contactTitle}>Contact Details</Text>

            <Text style={styles.contactText}>
              👤 Name: {selectedItem?.contactName || "Not provided"}
            </Text>

            <Text style={styles.contactText}>
              📞 Phone: {selectedItem?.contactNumber || "Not provided"}
            </Text>

            <View style={[styles.statusBadge, styles.found, { alignSelf: "flex-start", marginTop: 12 }]}>
              <Text style={[styles.statusText, { color: "#16A34A" }]}>
                {selectedItem?.status}
              </Text>
            </View>

          </View>
        </View>
      </Modal>
    </>
  );
}

/* 🔹 STYLES */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    padding: 16,
  },

  itemCardHorizontal: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 12,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
    elevation: 2,
    position: "relative",
  },

  itemImageRight: {
    width: 110,
    height: 110,
    borderRadius: 12,
    backgroundColor: "#E5E7EB",
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },

  image: {
    width: "100%",
    height: "100%",
  },

  leftContent: {
    flex: 1,
    paddingRight: 10,
  },

  statusBadge: {
    position: "absolute",
    bottom: 10,
    right: 10,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
  },

  statusText: {
    fontSize: 12,
    fontWeight: "600",
  },

  found: {
    backgroundColor: "#DCFCE7",
  },

  itemTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#0F172A",
  },

  itemDesc: {
    fontSize: 14,
    color: "#64748B",
    marginVertical: 4,
  },

  meta: {
    marginTop: 8,
    gap: 6,
  },

  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  metaText: {
    fontSize: 13,
    color: "#64748B",
  },

  /* 🔹 MODAL */
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },

  modalCard: {
    width: "90%",
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
  },

  closeBtn: {
    position: "absolute",
    top: 12,
    right: 12,
    zIndex: 10,
  },

  modalImage: {
    width: "100%",
    height: 220,
    borderRadius: 14,
    marginBottom: 12,
  },

  modalTitle: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 6,
  },

  modalText: {
    fontSize: 14,
    color: "#334155",
    marginBottom: 4,
  },

  modalDesc: {
    fontSize: 14,
    color: "#475569",
    marginTop: 8,
  },

  divider: {
    height: 1,
    backgroundColor: "#E5E7EB",
    marginVertical: 12,
  },

  contactTitle: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 6,
  },

  contactText: {
    fontSize: 14,
    color: "#334155",
    marginBottom: 4,
  },
});
