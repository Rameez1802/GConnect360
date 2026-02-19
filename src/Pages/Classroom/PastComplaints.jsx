import React, { useCallback, useState, useContext } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Modal,
  ActivityIndicator
} from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import Icon from "react-native-vector-icons/Ionicons";
import { BASE_URL } from "../../config/api";
import { UserContext } from '../../context/UserContext';
import useTabHeaderTitle from '../../Components/useTabHeaderTitle'

export default function PastComplaints({ navigation }) {
  const [complaints, setComplaints] = useState([]);
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const { user } = useContext(UserContext);
  const [loading, setLoading] = useState(true);

  useTabHeaderTitle(navigation, "Past Complaints", true);

  useFocusEffect(
    useCallback(() => {
      fetchResolvedComplaints();
    }, [])
  );

  const fetchResolvedComplaints = async () => {
    try {
      setLoading(true);

      const res = await fetch(`${BASE_URL}/complaints/resolved/${user._id}`);
      const data = await res.json();
      setComplaints(data);

    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };


  return (
    <>
      {loading ? (
        <View style={styles.loaderContainer}>
          <ActivityIndicator size="large" color="#2563EB" />
          <Text style={styles.loadingText}>Loading complaints</Text>
        </View>
      ) : (
        <ScrollView
          style={styles.activityCard}
          contentContainerStyle={
            complaints.length === 0 && styles.emptyContainer
          }
        >
          {complaints.length === 0 ? (
            <View style={styles.emptyState}>
              <Icon
                name="checkmark-done-outline"
                size={64}
                color="#CBD5E1"
              />
              <Text style={styles.emptyTitle}>
                No Past Complaints
              </Text>
              <Text style={styles.emptySubtitle}>
                You don’t have any resolved complaints yet.
              </Text>
            </View>
          ) : (
            complaints.map((item) => (
              <TouchableOpacity
                key={item._id}
                style={styles.activityItem}
                activeOpacity={0.8}
                onPress={() => setSelectedComplaint(item)}
              >
                {/* IMAGE */}
                <View style={styles.imageBox}>
                  {item.image ? (
                    <Image source={{ uri: item.image }} style={styles.image} />
                  ) : (
                    <Icon name="image-outline" size={26} color="#94A3B8" />
                  )}
                </View>

                {/* TEXT */}
                <View style={{ flex: 1 }}>
                  <Text style={styles.activityHeading} numberOfLines={1}>
                    {item.title}
                  </Text>
                  <Text style={styles.metaText}>
                    Location - {item.location}
                  </Text>
                  <Text style={styles.metaText}>
                    Room no. - {item.roomNo}
                  </Text>
                </View>

                {/* STATUS */}
                <View style={[styles.statusPill, styles.resolved]}>
                  <Text style={[styles.statusText, styles.resolvedText]}>
                    Resolved
                  </Text>
                </View>
              </TouchableOpacity>
            ))
          )}
        </ScrollView>
      )}



      {/* 🔹 MODAL */}
      <Modal
        visible={!!selectedComplaint}
        transparent
        animationType="fade"
        onRequestClose={() => setSelectedComplaint(null)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            {/* IMAGE */}
            {selectedComplaint?.image ? (
              <Image
                source={{ uri: selectedComplaint.image }}
                style={styles.modalImage}
              />
            ) : (
              <View style={styles.noImage}>
                <Icon name="image-outline" size={40} color="#94A3B8" />
              </View>
            )}

            {/* CLOSE */}
            <TouchableOpacity
              style={styles.closeBtn}
              onPress={() => setSelectedComplaint(null)}
            >
              <Icon name="close" size={22} color="#fff" />
            </TouchableOpacity>

            {/* DETAILS */}
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>
                {selectedComplaint?.title}
              </Text>

              <Text style={styles.modalText}>
                Category: {selectedComplaint?.category}
              </Text>
              <Text style={styles.modalText}>
                Location: {selectedComplaint?.location}
              </Text>
              <Text style={styles.modalText}>
                Room No: {selectedComplaint?.roomNo}
              </Text>

              <Text style={styles.modalDesc}>
                {selectedComplaint?.description?.trim()
                  ? selectedComplaint.description
                  : "No description was provided for this complaint."}
              </Text>

              <View style={[styles.statusPill, styles.resolved]}>
                <Text style={[styles.statusText, styles.resolvedText]}>
                  Resolved
                </Text>
              </View>
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  activityCard: {
    padding: 10,
    // marginBottom: 32,
    backgroundColor: "#F8FAFC"
  },

  activityItem: {
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 10,
    marginBottom: 8,
    flexDirection: "row",
    alignItems: "center",
    elevation: 2,
  },

  imageBox: {
    width: 70,
    height: 70,
    borderRadius: 12,
    backgroundColor: "#E5E7EB",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
    overflow: "hidden",
  },

  image: {
    width: "100%",
    height: "100%",
  },

  activityHeading: {
    fontSize: 15,
    fontWeight: "600",
    marginBottom: 6,
  },

  metaText: {
    fontSize: 13,
    color: "#64748B",
  },

  statusPill: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    alignSelf: "flex-end",
  },

  statusText: {
    fontSize: 12,
    fontWeight: "600",
  },

  resolved: {
    backgroundColor: "#E8F5E9",
  },

  resolvedText: {
    color: "#22C55E",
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
    overflow: "hidden",
  },

  modalImage: {
    width: "100%",
    height: 200,
  },

  noImage: {
    height: 200,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F1F5F9",
  },

  closeBtn: {
    position: "absolute",
    top: 10,
    right: 10,
    backgroundColor: "#DC2626",
    borderRadius: 20,
    padding: 6,
  },

  modalContent: {
    padding: 16,
  },

  modalTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 8,
  },

  modalText: {
    fontSize: 14,
    color: "#475569",
    marginBottom: 4,
  },

  modalDesc: {
    fontSize: 14,
    color: "#0F172A",
    marginVertical: 10,
  },
  emptyContainer: {
    flexGrow: 1,
    justifyContent: "center",
  },

  emptyState: {
    alignItems: "center",
    marginTop: -40,
  },

  emptyTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#0F172A",
    marginTop: 14,
  },

  emptySubtitle: {
    fontSize: 14,
    color: "#64748B",
    marginTop: 6,
    textAlign: "center",
    paddingHorizontal: 30,
  },

  loaderContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F8FAFC",
  },

  loadingText: {
    marginTop: 12,
    fontSize: 14,
    color: "#64748B",
  },


});
