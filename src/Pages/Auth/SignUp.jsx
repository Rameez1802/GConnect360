import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Image,
  Alert,
} from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import { launchCamera, launchImageLibrary } from "react-native-image-picker";
import { BASE_URL } from "../../config/api";

export default function SignUp({ navigation }) {

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [admissionNo, setAdmissionNo] = useState("");

  const [profilePhoto, setProfilePhoto] = useState(null);
  const [idFront, setIdFront] = useState(null);
  const [idBack, setIdBack] = useState(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const pickImage = async (setter) => {
    const result = await launchImageLibrary({
      mediaType: "photo",
      quality: 0.8,
    });

    if (!result.didCancel) {
      setter(result.assets[0]);
    }
  };

  const handleSignup = async () => {
    if (!firstName || !lastName || !phone || !admissionNo || !profilePhoto || !idFront || !idBack) {
      setError("All fields are compulsory");
      return;
    }

    if (phone.length !== 10) {
      setError("Enter valid 10-digit phone");
      return;
    }

    setError("");
    setLoading(true);

    const formData = new FormData();

    formData.append("firstName", firstName);
    formData.append("lastName", lastName);
    formData.append("phone", phone);
    formData.append("admissionNo", admissionNo);

    formData.append("profilePhoto", {
      uri: profilePhoto.uri,
      type: profilePhoto.type,
      name: "profile.jpg",
    });

    formData.append("idFront", {
      uri: idFront.uri,
      type: idFront.type,
      name: "id_front.jpg",
    });

    formData.append("idBack", {
      uri: idBack.uri,
      type: idBack.type,
      name: "id_back.jpg",
    });

    try {
      const res = await fetch(`${BASE_URL}/auth/signup`, {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message);
        setLoading(false);
        return;
      }

      Alert.alert("Success", "Signup submitted. Wait for admin approval.");
      navigation.navigate("Login");

    } catch {
      setError("Server Error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>

      {/* Header */}
      <View style={styles.topSection}>
        <Icon name="school-outline" size={60} color="#fff" />
        <Text style={styles.appName}>CampusConnect</Text>
      </View>

      {/* Card */}
      <View style={styles.card}>
        <Text style={styles.welcome}>Create Account</Text>

        {/* First Name */}
        <View style={styles.inputWrapper}>
          <Icon name="person-outline" size={20} color="#6B7280" />
          <TextInput
            style={styles.input}
            placeholder="First Name"
            value={firstName}
            onChangeText={setFirstName}
          />
        </View>

        {/* Last Name */}
        <View style={styles.inputWrapper}>
          <Icon name="person-outline" size={20} color="#6B7280" />
          <TextInput
            style={styles.input}
            placeholder="Last Name"
            value={lastName}
            onChangeText={setLastName}
          />
        </View>

        {/* Phone */}
        <View style={styles.inputWrapper}>
          <Icon name="call-outline" size={20} color="#6B7280" />
          <TextInput
            style={styles.input}
            placeholder="Mobile Number"
            keyboardType="number-pad"
            maxLength={10}
            value={phone}
            onChangeText={setPhone}
          />
        </View>

        {/* Admission No */}
        <View style={styles.inputWrapper}>
          <Icon name="card-outline" size={20} color="#6B7280" />
          <TextInput
            style={styles.input}
            placeholder="Admission Number"
            value={admissionNo}
            onChangeText={setAdmissionNo}
          />
        </View>

        {/* Upload Buttons */}
        <TouchableOpacity style={styles.uploadBtn} onPress={() => pickImage(setProfilePhoto)}>
          <Text style={styles.uploadText}>Upload Live Photo</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.uploadBtn} onPress={() => pickImage(setIdFront)}>
          <Text style={styles.uploadText}>Upload ID Front</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.uploadBtn} onPress={() => pickImage(setIdBack)}>
          <Text style={styles.uploadText}>Upload ID Back</Text>
        </TouchableOpacity>

        {error !== "" && <Text style={styles.error}>{error}</Text>}

        <TouchableOpacity style={styles.button} onPress={handleSignup} disabled={loading}>
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.buttonText}>Sign Up</Text>
          )}
        </TouchableOpacity>

      </View>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F1F5F9",
  },

  topSection: {
    height: 300,
    backgroundColor: "#124aab",
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },

  appName: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "800",
    marginTop: 10,
  },

  card: {
    backgroundColor: "#fff",
    marginHorizontal: 20,
    marginTop: -60,
    borderRadius: 25,
    padding: 25,
    elevation: 8,
  },

  welcome: {
    fontSize: 22,
    fontWeight: "800",
    textAlign: "center",
    marginBottom: 25,
  },

  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F3F4F6",
    borderRadius: 15,
    paddingHorizontal: 15,
    height: 55,
    marginBottom: 15,
  },

  input: {
    flex: 1,
    marginLeft: 10,
  },

  uploadBtn: {
    backgroundColor: "#E0E7FF",
    padding: 12,
    borderRadius: 12,
    marginBottom: 10,
    alignItems: "center",
  },

  uploadText: {
    color: "#124aab",
    fontWeight: "600",
  },

  button: {
    backgroundColor: "#124aab",
    height: 55,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 20,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },

  error: {
    color: "red",
    textAlign: "center",
    marginTop: 10,
  },
});