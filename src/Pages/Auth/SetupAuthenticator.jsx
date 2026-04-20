import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import QRCode from "react-native-qrcode-svg";

export default function SetupAuthenticator({ navigation, route }) {

  // ✅ Get otpauth_url from backend
  const otpUrl = route?.params?.otpUrl;

  return (
    <ScrollView style={styles.container}>

      {/* Top Blue Section */}
      <View style={styles.topSection}>
        <Icon name="shield-checkmark-outline" size={60} color="#fff" />
        <Text style={styles.appName}>CampusConnect</Text>
      </View>

      {/* White Card */}
      <View style={styles.card}>

        <Text style={styles.title}>Secure Your Account</Text>

        <Text style={styles.subtitle}>
          Scan this QR code using Microsoft Authenticator.
        </Text>

        {/* QR CODE */}
        <View style={styles.qrContainer}>
          {otpUrl ? (
            <QRCode
              value={otpUrl}
              size={200}
            />
          ) : (
            <Text style={{ color: "red" }}>
              QR code not available
            </Text>
          )}
        </View>

        <Text style={styles.stepsTitle}>Steps:</Text>

        <Text style={styles.stepText}>
          1. Open Microsoft Authenticator
        </Text>
        <Text style={styles.stepText}>
          2. Tap "+" → Scan QR Code
        </Text>
        <Text style={styles.stepText}>
          3. Scan the QR shown above
        </Text>
        <Text style={styles.stepText}>
          4. Use the generated 6-digit OTP to login
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate("Login")}
        >
          <Text style={styles.buttonText}>Done</Text>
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
    height: 340,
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

  card: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 20,
    marginTop: -60,
    borderRadius: 25,
    padding: 25,
    elevation: 8,
  },

  title: {
    fontSize: 22,
    fontWeight: "800",
    textAlign: "center",
    marginBottom: 10,
    color: "#1F2937",
  },

  subtitle: {
    textAlign: "center",
    color: "#64748B",
    marginBottom: 20,
  },

  qrContainer: {
    alignItems: "center",
    marginBottom: 20,
  },

  stepsTitle: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 10,
  },

  stepText: {
    fontSize: 14,
    color: "#475569",
    marginBottom: 6,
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