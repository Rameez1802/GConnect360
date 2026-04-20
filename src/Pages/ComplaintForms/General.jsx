import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Image,
  Modal,
  PermissionsAndroid,
  Platform,
  ActivityIndicator,
} from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import { launchCamera, launchImageLibrary } from "react-native-image-picker";
import { BASE_URL } from "../../config/api";
import { useContext } from "react";
import { UserContext } from "../../context/UserContext";
import useTabHeaderTitle from '../../Components/useTabHeaderTitle'
import ImagePickerModal from "../../Components/ImagePickerModal";
import DropdownModal from "../../Components/DropdownModal";
import SuccessModal from "../../Components/SuccessModal";


const categories = [
  "Campus Cleanliness",
  "Security Issues",
  "Drinking Water",
  "Lighting Issues",
  "Others",
];

export default function General({ navigation }) {
  const [category, setCategory] = useState("Select category");
  const [showCategoryMenu, setShowCategoryMenu] = useState(false);

  const [location, setLocation] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const [image, setImage] = useState(null);
  const [showPicker, setShowPicker] = useState(false);

  const { user } = useContext(UserContext);

  const [submitting, setSubmitting] = useState(false);
  const [successModal, setSuccessModal] = useState(false);


  useTabHeaderTitle(navigation, "General Complaints", true);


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
    if (!category || !title.trim() || !location.trim()) {
      return;
    }

    const payload = {
      title,
      category,
      location,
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
        setCategory("Campus Cleanliness");
        setLocation("");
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
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 40 }}
    >
      <View style={styles.card}>
        {/* HEADER */}
        <View style={styles.headerRow}>
          <View style={styles.iconBox}>
            <Icon name="clipboard-outline" size={22} color="#fff" />
          </View>
          <Text style={styles.headerTitle}>General Complaints</Text>
        </View>

        {/* CATEGORY */}
        <Text style={styles.label}>Category *</Text>
        <TouchableOpacity
          style={styles.inputBox}
          onPress={() => setShowCategoryMenu(true)}
        >
          <Text style={{
            color: category === "Select category" ? "#94A3B8" : "#0F172A"
          }}>
            {category}
          </Text>
          <Icon name="chevron-down" />
        </TouchableOpacity>

        {/* LOCATION */}
        <Text style={styles.label}>Location *</Text>
        <TextInput
          style={styles.inputBox}
          placeholder="e.g., Main Canteen, Block A"
          placeholderTextColor="#94A3B8"
          value={location}
          onChangeText={setLocation}
        />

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
        <Text style={styles.label}>Description</Text>
        <TextInput
          style={styles.textArea}
          placeholder="Provide detailed information about the issue..."
          placeholderTextColor="#94A3B8"
          multiline
          textAlignVertical="top"
          value={description}
          onChangeText={setDescription}
        />

        {/* 📸 UPLOAD PHOTO */}
        <Text style={styles.label}>Upload Photo (Optional)</Text>
        <TouchableOpacity
          style={styles.uploadBox}
          onPress={() => setShowPicker(true)}
          activeOpacity={0.8}
        >
          {!image ? (
            <>
              <Icon name="cloud-upload-outline" size={34} color="#64748B" />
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

      {/* REUSABLE MODALS */}

      <ImagePickerModal
        visible={showPicker}
        onCamera={openCamera}
        onGallery={openGallery}
        onClose={() => setShowPicker(false)}
      />

      <DropdownModal
        visible={showCategoryMenu}
        items={categories}
        selected={category}
        onSelect={(item) => {
          setCategory(item);
          setShowCategoryMenu(false);
        }}
        onClose={() => setShowCategoryMenu(false)}
      />

      <SuccessModal
        visible={successModal}
        title="Complaint Submitted"
        message="Your complaint has been registered successfully."
        onClose={() => setSuccessModal(false)}
      />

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

});
