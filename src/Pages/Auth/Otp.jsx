import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ActivityIndicator
} from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import { BASE_URL } from "../../config/api";
import { useContext } from "react";
import { UserContext } from "../../context/UserContext";
import AsyncStorage from "@react-native-async-storage/async-storage";



export default function Otp({ route, navigation }) {
  const { phone } = route.params;
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const { setUser } = useContext(UserContext);
  const [loading, setLoading] = useState(false);

  const verifyOtp = async () => {
  if (!otp) {
    setError("Please enter OTP");
    return;
  }

  setLoading(true);      // ✅ START LOADING
  setError("");

  try {
    const res = await fetch(`${BASE_URL}/auth/verify-otp`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ phone, otp }),
    });

    const data = await res.json();

    if (!res.ok) {
      setError(data.message || "Invalid OTP");
      return;
    }

    // ✅ SAVE LOGGED-IN USER
    setUser(data.user);
    await AsyncStorage.setItem("user", JSON.stringify(data.user));

  } catch (err) {
    setError("Server error");
  } finally {
    setLoading(false);   // ✅ STOP LOADING (VERY IMPORTANT)
  }
};


  return (
  <View style={styles.container}>
    
    {/* Top Header */}
    <View style={styles.topSection}>
      <Icon name="key-outline" size={60} color="#fff" />
      <Text style={styles.appName}>CampusConnect</Text>
    </View>

    {/* White Card */}
    <View style={styles.card}>

      <Text style={styles.welcome}>Verify OTP</Text>
      <Text style={styles.subtitle}>
        Enter the 6-digit code from Microsoft Authenticator
      </Text>

      {/* OTP Input */}
      <View style={styles.inputWrapper}>
        <Icon name="lock-closed-outline" size={20} color="#6B7280" />
        <TextInput
          style={styles.input}
          keyboardType="number-pad"
          maxLength={6}
          value={otp}
          onChangeText={setOtp}
          placeholder="Enter 6-digit OTP"
          placeholderTextColor="#9CA3AF"
        />
      </View>

      {error !== "" && (
        <Text style={styles.error}>{error}</Text>
      )}

      {/* Verify Button */}
      <TouchableOpacity
        style={[styles.button, loading && { opacity: 0.7 }]}
        onPress={verifyOtp}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>Verify & Login</Text>
        )}
      </TouchableOpacity>

    </View>
  </View>
);
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F1F5F9",
  },

  /* Blue Header */
  topSection: {
    height: 400,
    backgroundColor: "#124aab",
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },

  appName: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "800",
    marginTop: 10,
  },

  /* White Card */
  card: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 20,
    marginTop: -60,
    borderRadius: 25,
    padding: 25,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 10 },
    shadowRadius: 20,
    elevation: 8,
  },

  welcome: {
    fontSize: 22,
    fontWeight: "800",
    textAlign: "center",
    marginBottom: 8,
    color: "#1F2937",
  },

  subtitle: {
    fontSize: 14,
    textAlign: "center",
    color: "#64748B",
    marginBottom: 25,
  },

  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F3F4F6",
    borderRadius: 15,
    paddingHorizontal: 15,
    height: 55,
  },

  input: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
    color: "#111827",
    letterSpacing: 6,
    fontWeight: "700",
  },

  error: {
    color: "#DC2626",
    fontSize: 13,
    marginTop: 10,
    textAlign: "center",
    fontWeight: "600",
  },

  button: {
    backgroundColor: "#124aab",
    height: 55,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 25,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
});
