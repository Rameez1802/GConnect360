import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
} from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import { BASE_URL } from "../../config/api";
import { ActivityIndicator } from "react-native";


export default function Login({ navigation }) {
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);


  const checkPhone = async () => {
    if (phone.length !== 10) {
      setError("Enter a valid 10-digit mobile number");
      return;
    }

    setError("");
    setLoading(true);

    try {
      const res = await fetch(`${BASE_URL}/auth/check-phone`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone }),
      });

      const data = await res.json();

      // ✅ Handle different cases properly
      if (res.status === 404) {
        setError("You are not registered");
        return;
      }

      if (res.status === 403) {
        if (data.message === "PENDING_APPROVAL") {
          setError(
            "Your account is under review by the administration. You will be able to login once approved."
          );
          return;
        }

        if (data.message === "ACCOUNT_REJECTED") {
          setError(
            "Your registration was rejected. Please contact the administration."
          );
          return;
        }
      }

      if (res.ok) {
        navigation.navigate("Otp", { phone });
      }

    } catch (error) {
      setError("Server not reachable. Please try again later.");
    } finally {
      setLoading(false);
    }
  };


  return (
    <View style={styles.container}>

      {/* Top Header */}
      <View style={styles.topSection}>
        <Icon name="school-outline" size={60} color="#fff" />
        <Text style={styles.appName}>CampusConnect</Text>
      </View>

      {/* Login Card */}
      <View style={styles.card}>

        <Text style={styles.welcome}>Welcome Back !</Text>

        {/* Mobile Input */}
        <View style={styles.inputWrapper}>
          <Icon name="call-outline" size={20} color="#6B7280" />
          <TextInput
            style={styles.input}
            placeholder="Enter Mobile Number"
            keyboardType="number-pad"
            maxLength={10}
            value={phone}
            onChangeText={setPhone}
            placeholderTextColor="#9CA3AF"
          />
        </View>

        {error !== "" && (
          <Text style={styles.error}>{error}</Text>
        )}

        {/* Continue Button */}
        <TouchableOpacity
          style={[
            styles.button,
            loading && { opacity: 0.7 }
          ]}
          onPress={checkPhone}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.buttonText}>Continue</Text>
          )}
        </TouchableOpacity>

        {/* Create Account */}
        <View style={styles.createAccountRow}>
          <Text style={styles.createText}>
            Don’t have an account?
          </Text>

          <TouchableOpacity
            onPress={() => navigation.navigate("SignUp")}
            activeOpacity={0.7}
          >
            <Text style={styles.linkText}>
              {" "}Create Account
            </Text>
          </TouchableOpacity>
        </View>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F1F5F9",
  },

  /* Top Blue Section */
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
    marginBottom: 25,
    color: "#1F2937",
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
    fontSize: 15,
    color: "#111827",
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

  createText: {
    fontSize: 14,
    color: "#475569",
  },
  linkText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#124aab",
  },
  createAccountRow: {
    marginTop: 20,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
});
