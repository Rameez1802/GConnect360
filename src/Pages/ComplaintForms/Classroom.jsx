import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Image,
  Modal,
  ScrollView,
  PermissionsAndroid,
  Platform,
  Alert,
} from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import { launchCamera, launchImageLibrary } from "react-native-image-picker";
import { BASE_URL } from "../../config/api";
import { useContext } from "react";
import { UserContext } from "../../context/UserContext";
import useTabHeaderTitle from '../../Components/useTabHeaderTitle'
import { ActivityIndicator } from "react-native";


const categories = [
  "Cleaning",
  "Repairs & Maintenance",
  "Electrical",
  "Air Conditioner",
  "WiFi",
  "Projector / TV",
  "Furniture / Carpentry",
  "Security",
  "Medical",
  "Common Area",
  "Community",
  "Others",
];

export default function Classroom({ navigation }) {
  const [category, setCategory] = useState("Select category");
  const [location, setLocation] = useState("Select location");
  const [showBlockMenu, setShowBlockMenu] = useState(false);
  const [showCategoryMenu, setShowCategoryMenu] = useState(false);

  const [title, setTitle] = useState("");
  const [roomNo, setRoomNo] = useState("");
  const [description, setDescription] = useState("");

  const [image, setImage] = useState(null);
  const [showPicker, setShowPicker] = useState(false);

  const { user } = useContext(UserContext);

  const [submitting, setSubmitting] = useState(false);
  const [successModal, setSuccessModal] = useState(false);


  useTabHeaderTitle(navigation, "Classroom Complaints", true);

  /* CAMERA PERMISSION */
  const requestCameraPermission = async () => {
    if (Platform.OS === "android") {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.CAMERA
      );
      return granted === PermissionsAndroid.RESULTS.GRANTED;
    }
    return true;
  };

  const openCamera = async () => {
    setShowPicker(false);

    setTimeout(async () => {
      const ok = await requestCameraPermission();
      if (!ok) return;

      launchCamera(
        { mediaType: "photo", quality: 0.7, includeBase64: true },
        (res) => {
          if (!res.didCancel && !res.errorCode && res.assets?.length > 0) {
            setImage(res.assets[0]);
          }
        }
      );
    }, 400);
  };


  const openGallery = () => {
    setShowPicker(false);

    setTimeout(() => {
      launchImageLibrary(
        { mediaType: "photo", quality: 0.7, includeBase64: true },
        (res) => {
          if (!res.didCancel && !res.errorCode && res.assets?.length > 0) {
            setImage(res.assets[0]);
          }
        }
      );
    }, 400);
  };


  /* 🔹 SUBMIT COMPLAINT */
  const submitComplaint = async () => {
    if (
      !title ||
      category === "Select category" ||
      location === "Select location" ||
      !roomNo
    ) {
      Alert.alert("Error", "Please fill all required fields");
      return;
    }

    const payload = {
      title,
      category,
      location,
      roomNo,
      description,
      image: image?.base64
        ? `data:image/jpeg;base64,${image.base64}`
        : "",

      status: "Pending",
      user: user._id,
    };

    try {
      setSubmitting(true);

      const res = await fetch(`${BASE_URL}/complaints`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        setSuccessModal(true);

        // reset form
        setTitle("");
        setCategory("Select category");
        setLocation("Select location");
        setRoomNo("");
        setDescription("");
        setImage(null);
      } else {
        Alert.alert("Error", "Failed to submit complaint");
      }
    } catch (err) {
      Alert.alert("Error", "Server error");
    } finally {
      setSubmitting(false);
    }
  };


  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: 40 }}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.card}>

        {/* CATEGORY */}
        <Text style={styles.label}>Category *</Text>
        <TouchableOpacity
          style={styles.inputBox}
          onPress={() => setShowCategoryMenu(true)}
        >
          <Text
            style={{
              color:
                category === "Select category" ? "#94A3B8" : "#0F172A",
            }}
          >
            {category}
          </Text>
          <Icon name="chevron-down" />
        </TouchableOpacity>

        {showCategoryMenu && (
          <View style={styles.dropdownOverlay}>
            <View style={styles.dropdown}>
              {categories.map((item) => (
                <TouchableOpacity
                  key={item}
                  style={styles.dropdownItem}
                  onPress={() => {
                    setCategory(item);
                    setShowCategoryMenu(false);
                  }}
                >
                  <Text style={styles.dropdownText}>{item}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {/* TITLE */}
        <Text style={styles.label}>Title *</Text>
        <TextInput
          style={styles.inputBox}
          value={title}
          onChangeText={setTitle}
          placeholder="Enter title"
          placeholderTextColor="#94A3B8"
        />

        {/* LOCATION */}
        <Text style={styles.label}>Location *</Text>
        <TouchableOpacity
          style={styles.inputBox}
          onPress={() => setShowBlockMenu(true)}
        >
          <Text
            style={{
              color: location === "Select location" ? "#94A3B8" : "#0F172A",
            }}
          >
            {location}
          </Text>
          <Icon name="chevron-down" />
        </TouchableOpacity>

        {showBlockMenu && (
          <View style={styles.dropdownOverlay}>
            <View style={styles.dropdown}>
              {["A Block", "B Block", "C Block", "AI & DS Block"].map((item) => (
                <TouchableOpacity
                  key={item}
                  style={styles.dropdownItem}
                  onPress={() => {
                    setLocation(item);
                    setShowBlockMenu(false);
                  }}
                >
                  <Text style={styles.dropdownText}>{item}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {/* ROOM */}
        <Text style={styles.label}>Room no. *</Text>
        <TextInput
          style={styles.inputBox}
          value={roomNo}
          onChangeText={setRoomNo}
          placeholder="Enter Room no."
          placeholderTextColor="#94A3B8"
        />

        {/* DESCRIPTION */}
        <Text style={styles.label}>Description</Text>
        <TextInput
          style={styles.textArea}
          textAlignVertical="top"
          multiline
          value={description}
          onChangeText={setDescription}
          placeholder="Briefly describe the issue"
          placeholderTextColor="#94A3B8"
        />

        {/* IMAGE */}
        <Text style={styles.label}>Upload Photo</Text>
        <TouchableOpacity
          style={styles.uploadBox}
          onPress={() => setShowPicker(true)}
        >
          {!image ? (
            <>
              <Icon name="cloud-upload-outline" size={32} color="#64748B" />
              <Text style={styles.uploadText}>Click to upload</Text>
            </>
          ) : (
            <>
              <Image source={{ uri: image.uri }} style={styles.previewImage} />
              <TouchableOpacity
                style={styles.removeBtn}
                onPress={() => setImage(null)}
              >
                <Icon name="close" size={18} color="#fff" />
              </TouchableOpacity>
            </>
          )}
        </TouchableOpacity>

        {/* SUBMIT */}
        <TouchableOpacity
          style={[
            styles.submitBtn,
            submitting && { opacity: 0.7 },
          ]}
          onPress={submitComplaint}
          disabled={submitting}
        >
          {submitting ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.submitText}>Submit Complaint</Text>
          )}
        </TouchableOpacity>

      </View>

      {/* IMAGE PICKER MODAL */}
      <Modal transparent visible={showPicker} animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <TouchableOpacity style={styles.optionBtn} onPress={openCamera}>
              <Icon name="camera-outline" size={20} />
              <Text style={styles.optionText}>Take Photo</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.optionBtn} onPress={openGallery}>
              <Icon name="image-outline" size={20} />
              <Text style={styles.optionText}>Choose from Gallery</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.optionBtn, { justifyContent: "center" }]}
              onPress={() => setShowPicker(false)}
            >
              <Text style={{ color: "red" }}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
      
      {/* Success MODAL */}
      <Modal
        transparent
        visible={successModal}
        animationType="fade"
        onRequestClose={() => setSuccessModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.successCard}>
            <View style={styles.successIcon}>
              <Icon name="checkmark-circle" size={64} color="#16A34A" />
            </View>

            <Text style={styles.successTitle}>Complaint Submitted</Text>
            <Text style={styles.successSubtitle}>
              Your complaint has been registered successfully.
            </Text>

            <TouchableOpacity
              style={styles.successBtn}
              onPress={() => setSuccessModal(false)}
            >
              <Text style={styles.successBtnText}>Done</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

    </ScrollView>
  );
}



const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    padding: 16,
    // justifyContent: "center"

  },
  backRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
    gap: 6,
  },
  backText: {
    fontSize: 15,
    fontWeight: "500",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 6,
  },
  inputBox: {
    borderWidth: 1,
    borderColor: "#c9cfd7ff",
    backgroundColor: "#F8FAFC",
    borderRadius: 12,
    padding: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  textArea: {
    borderWidth: 1,
    borderColor: "#CBD5E1",
    backgroundColor: "#F8FAFC",
    borderRadius: 14,
    padding: 14,
    height: 120,
    fontSize: 14,
    color: "#0F172A",
    marginBottom: 16,
  },

  uploadBox: {
    borderWidth: 2,
    borderStyle: "dashed",
    borderColor: "#CBD5E1",
    borderRadius: 14,
    height: 180,              // ✅ fixed height
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 24,
    backgroundColor: "#F8FAFC",
    overflow: "hidden",       // ✅ prevents shrink
  },

  uploadText: {
    fontSize: 14,
    color: "#64748B",
    marginTop: 10,
    fontWeight: "500",
  },

  submitBtn: {
    backgroundColor: "#2563EB",
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: "center",
  },

  submitText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },


  dropdownOverlay: {
    position: "absolute",
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "rgba(0,0,0,0.2)",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 10,
  },

  dropdown: {
    width: "80%",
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

  previewImage: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },

  removeBtn: {
    position: "absolute",
    top: 8,
    right: 8,
    backgroundColor: "#DC2626",
    width: 26,
    height: 26,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },

  modalBox: {
    backgroundColor: "#fff",
    width: "80%",
    borderRadius: 12,
    padding: 16,
  },

  optionBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingVertical: 12,
  },

  optionText: {
    fontSize: 16,
  },

  successCard: {
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 24,
    alignItems: "center",
    width: "85%",
  },

  successIcon: {
    marginBottom: 12,
  },

  successTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#0F172A",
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
