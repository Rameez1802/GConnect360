import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Image,
  ScrollView,
  PermissionsAndroid,
  Platform,
  Modal,
} from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import { launchCamera, launchImageLibrary } from "react-native-image-picker";
import { BASE_URL } from "../../config/api";
import { useContext } from "react";
import { UserContext } from "../../context/UserContext";
import useTabHeaderTitle from '../../Components/useTabHeaderTitle'
import { ActivityIndicator } from "react-native";


const foodCategories = [
  "Food Quality",
  "Hygiene & Cleanliness",
  "Overpricing",
  "Staff Behavior",
  "Food Availability",
  "Expired / Stale Food",
  "Others",
];

export default function Canteen({ navigation }) {
  const [category, setCategory] = useState("Select category");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const [image, setImage] = useState(null);
  const [showPicker, setShowPicker] = useState(false);
  const [showCategoryMenu, setShowCategoryMenu] = useState(false);

  const { user } = useContext(UserContext);

  const [submitting, setSubmitting] = useState(false);
  const [successModal, setSuccessModal] = useState(false);


  useTabHeaderTitle(navigation, "University Mess Complaints", true);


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
  
  /* 📸 IMAGE PICKERS */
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

  /* 🚀 SUBMIT COMPLAINT */
  const submitComplaint = async () => {
    if (category === "Select category" || !title.trim()) {
      return;
    }

    const payload = {
      title,
      category,
      location: "Galgotias University Mess",
      roomNo: "N/A",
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

        // RESET FORM
        setCategory("Select category");
        setTitle("");
        setDescription("");
        setImage(null);
      }
    } catch (err) {
      console.log(err);
    } finally {
      setSubmitting(false);
    }
  };


  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: 40 }}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.card}>

        {/* HEADER */}
        <View style={styles.headerRow}>
          <View style={styles.iconBox}>
            <Icon name="restaurant-outline" size={26} color="#fff" />
          </View>
          <Text style={styles.headerTitle}>Mess & Food Services</Text>
        </View>

        {/* CATEGORY */}
        <Text style={styles.label}>Complaint Category *</Text>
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
              {foodCategories.map((item) => (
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
          placeholder="Brief description of the issue"
          placeholderTextColor="#94A3B8"
          value={title}
          onChangeText={setTitle}
        />

        {/* DESCRIPTION */}
        <Text style={styles.label}>Description *</Text>
        <TextInput
          style={styles.textArea}
          textAlignVertical="top"
          multiline
          placeholder="Provide detailed information about the issue..."
          placeholderTextColor="#94A3B8"
          value={description}
          onChangeText={setDescription}
        />

        {/* IMAGE UPLOAD (SAME AS CLASSROOM) */}
        <Text style={styles.label}>Upload Photo (Optional)</Text>
        <TouchableOpacity
          style={styles.uploadBox}
          onPress={() => setShowPicker(true)}
          activeOpacity={0.8}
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
      <Modal
        transparent
        visible={successModal}
        animationType="fade"
        onRequestClose={() => setSuccessModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.successCard}>
            <Icon name="checkmark-circle" size={64} color="#16A34A" />

            <Text style={styles.successTitle}>Complaint Submitted</Text>
            <Text style={styles.successSubtitle}>
              Your mess complaint has been registered successfully.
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
    marginBottom: 20,
  },

  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: "#64748B",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },

  headerTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#0F172A",
  },

  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#0F172A",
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

  inputText: {
    fontSize: 15,
    color: "#0F172A",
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
    height: 180,              // ✅ FIXED HEIGHT
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 24,
    backgroundColor: "#F8FAFC",
    overflow: "hidden",       // ✅ REQUIRED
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

  uploadText: {
    fontSize: 14,
    color: "#64748B",
    marginTop: 8,
    fontWeight: "500",
  },

  uploadHint: {
    fontSize: 12,
    color: "#94A3B8",
    marginTop: 4,
  },

  submitBtn: {
    backgroundColor: "#2563EB",
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: "center",
  },

  submitText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },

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

  modalOverlay: {
    flex: 1,                         // ✅ REQUIRED
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",         // ✅ CENTER VERTICALLY
    alignItems: "center",             // ✅ CENTER HORIZONTALLY
  },

  modalBox: {
    backgroundColor: "#FFFFFF",
    width: "80%",
    borderRadius: 14,
    padding: 16,
    elevation: 5,                     // Android shadow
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

