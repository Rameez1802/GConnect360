import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Modal,
  Image,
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


const harassmentTypes = [
  "Ragging",
  "Bullying / Intimidation",
  "Sexual Harassment",
  "Verbal Abuse / Threats",
  "Discrimination",
  "Cyber Harassment",
  "Physical Assault",
  "Stalking",
  "Mental / Emotional Harassment",
  "Others",
];

const accusedTypes = [
  "Student",
  "Faculty Member",
  "Staff",
  "Outsider",
  "Unknown",
];

export default function Harassment({ navigation }) {
  const [type, setType] = useState("Select type");
  const [accusedType, setAccusedType] = useState("Select type");

  const [name, setName] = useState("");
  const [department, setDepartment] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [witnesses, setWitnesses] = useState("");

  const [showTypeMenu, setShowTypeMenu] = useState(false);
  const [showAccusedMenu, setShowAccusedMenu] = useState(false);

  /* 📸 IMAGE STATES */
  const [image, setImage] = useState(null);
  const [showPicker, setShowPicker] = useState(false);

  const { user } = useContext(UserContext);

  const [submitting, setSubmitting] = useState(false);
  const [successModal, setSuccessModal] = useState(false);


  useTabHeaderTitle(navigation, "Harassment Complaints", true);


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

  const submitComplaint = async () => {
    if (type === "Select type" || !date || !description.trim()) {
      return;
    }

    const payload = {
      title: `${type} Complaint`,
      category: "Harassment / Ragging",

      location: location || "N/A",
      roomNo: "N/A",

      description: `
Type: ${type}
Accused Type: ${accusedType}
Name: ${name}
Department: ${department}
Date: ${date}
Time: ${time}
Location: ${location}
Witnesses: ${witnesses}

Details:
${description}
    `,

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
        setType("Select type");
        setAccusedType("Select type");
        setName("");
        setDepartment("");
        setDate("");
        setTime("");
        setLocation("");
        setDescription("");
        setWitnesses("");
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
            <Icon name="alert-circle-outline" size={22} color="#fff" />
          </View>
          <View>
            <Text style={styles.title}>Harassment / Ragging Complaint</Text>
            <Text style={styles.subtitle}>
              Report any form of harassment or bullying
            </Text>
          </View>
        </View>

        {/* TYPE */}
        <Text style={styles.label}>Type of Harassment *</Text>
        <TouchableOpacity
          style={styles.inputBox}
          onPress={() => setShowTypeMenu(true)}
        >
          <Text style={type === "Select type" ? styles.placeholder : styles.text}>
            {type}
          </Text>
          <Icon name="chevron-down" />
        </TouchableOpacity>

        {/* ACCUSED SECTION */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Details of Accused (if known)</Text>

          <Text style={styles.label}>Accused Person Type</Text>
          <TouchableOpacity
            style={styles.inputBox}
            onPress={() => setShowAccusedMenu(true)}

          >
            <Text
              style={
                accusedType === "Select type"
                  ? styles.placeholder
                  : styles.text
              }
            >
              {accusedType}
            </Text>
            <Icon name="chevron-down" />
          </TouchableOpacity>

          <Text style={styles.label}>Name (if known)</Text>
          <TextInput
            style={styles.inputBox}
            value={name}
            onChangeText={setName}
            placeholder="Name of the accused person"
            placeholderTextColor="#94A3B8"
          />

          <Text style={styles.label}>Department / Other Details</Text>
          <TextInput
            style={styles.inputBox}
            value={department}
            onChangeText={setDepartment}
            placeholder="Details of the accused person"
            placeholderTextColor="#94A3B8"
          />
        </View>

        {/* INCIDENT DETAILS */}
        <Text style={styles.label}>Date of Incident *</Text>
        <TextInput style={styles.inputBox} value={date} onChangeText={setDate} placeholder="dd/mm/yyyy" placeholderTextColor="#94A3B8" />

        <Text style={styles.label}>Time of Incident</Text>
        <TextInput style={styles.inputBox} value={time} onChangeText={setTime} placeholder="__:__" placeholderTextColor="#94A3B8" />

        <Text style={styles.label}>Location</Text>
        <TextInput
          style={styles.inputBox}
          value={location}
          onChangeText={setLocation}
          placeholder="e.g., Block A Corridor, Canteen"
          placeholderTextColor="#94A3B8"
        />

        <Text style={styles.label}>Describe the Incident *</Text>
        <TextInput
          style={styles.textArea}
          multiline
          value={description}
          onChangeText={setDescription}
          placeholder="Please provide a detailed description of what happened..."
          placeholderTextColor="#94A3B8"
        />

        <Text style={styles.label}>Witnesses (if any)</Text>
        <TextInput
          style={styles.textArea}
          multiline
          value={witnesses}
          onChangeText={setWitnesses}
          placeholder="Names and contact details of witnesses"
          placeholderTextColor="#94A3B8"
        />

        {/* 📸 IMAGE UPLOAD */}
        <Text style={styles.label}>Upload Evidence (if any)</Text>
        <TouchableOpacity
          style={styles.uploadBox}
          onPress={() => setShowPicker(true)}
          activeOpacity={0.8}
        >
          {!image ? (
            <>
              <Icon name="cloud-upload-outline" size={30} color="#64748B" />
              <Text style={styles.uploadText}>Tap to upload</Text>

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

      {/* PICKER MODAL */}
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
              Your harassment complaint has been registered successfully.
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


      {/* TYPE MODALS */}
      <Modal transparent visible={showTypeMenu}>
        <Dropdown data={harassmentTypes} onSelect={setType} close={setShowTypeMenu} />
      </Modal>

      <Modal transparent visible={showAccusedMenu}>
        <Dropdown data={accusedTypes} onSelect={setAccusedType} close={setShowAccusedMenu} />
      </Modal>
    </ScrollView>
  );
}

/* DROPDOWN */
function Dropdown({ data, onSelect, close }) {
  return (
    <View style={styles.dropdownOverlay}>
      <View style={styles.dropdown}>
        {data.map((item) => (
          <TouchableOpacity
            key={item}
            style={styles.dropdownItem}
            onPress={() => {
              onSelect(item);
              close(false);
            }}
          >
            <Text style={styles.dropdownText}>{item}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}



const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    padding: 16,
  },

  backRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
    gap: 6,
  },

  backText: {
    fontSize: 14,
    fontWeight: "500",
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },

  headerRow: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 16,
  },

  iconBox: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: "#EF4444",
    alignItems: "center",
    justifyContent: "center",
  },

  title: {
    fontSize: 20,
    fontWeight: "700",
  },

  subtitle: {
    fontSize: 14,
    color: "#64748B",
    marginTop: 2,
  },

  label: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 6,
    marginTop: 14,
  },

  inputBox: {
    borderWidth: 1,
    borderColor: "#CBD5E1",
    backgroundColor: "#F8FAFC",
    borderRadius: 14,
    padding: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 4,
  },

  inputIcon: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#CBD5E1",
    backgroundColor: "#F8FAFC",
    borderRadius: 14,
    paddingHorizontal: 14,
    height: 48,
    marginBottom: 4,
  },

  flexInput: {
    flex: 1,
  },

  textArea: {
    borderWidth: 1,
    borderColor: "#CBD5E1",
    backgroundColor: "#F8FAFC",
    borderRadius: 14,
    padding: 14,
    height: 110,
    textAlignVertical: "top",
  },

  section: {
    backgroundColor: "#F1F5F9",
    borderRadius: 14,
    padding: 14,
    marginTop: 12,
  },

  sectionTitle: {
    fontSize: 14,
    fontWeight: "700",
    marginBottom: 8,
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
    marginTop: 8,
    color: "#64748B",
  },

  uploadHint: {
    fontSize: 12,
    color: "#94A3B8",
    marginTop: 2,
  },

  submitBtn: {
    backgroundColor: "#2563EB",
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: "center",

  },

  submitText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },

  placeholder: {
    color: "#94A3B8",
  },

  text: {
    color: "#0F172A",
  },

  dropdownOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.3)",
    justifyContent: "center",
    alignItems: "center",
  },

  dropdown: {
    width: "80%",
    backgroundColor: "#fff",
    borderRadius: 14,
  },

  dropdownItem: {
    padding: 14,
  },

  dropdownText: {
    fontSize: 15,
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

