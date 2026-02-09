import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Switch,
} from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import { useContext } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { UserContext } from "../../context/UserContext";

export default function Settings() {
  const [emailNoti, setEmailNoti] = useState(true);
  const [pushNoti, setPushNoti] = useState(true);
  const [smsNoti, setSmsNoti] = useState(false);

  const [complaintUpdates, setComplaintUpdates] = useState(true);
  const [lostFoundAlerts, setLostFoundAlerts] = useState(true);
  const [generalAnnouncements, setGeneralAnnouncements] = useState(false);

  const [darkMode, setDarkMode] = useState(false);

  const { setUser } = useContext(UserContext);

  const handleLogout = async () => {
    await AsyncStorage.removeItem("user");
    setUser(null);
  };



  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>

      {/* NOTIFICATION PREFERENCES */}
      <View style={styles.card}>
        <SectionHeader
          icon="notifications-outline"
          title="Notification Preferences"
          subtitle="Manage how you receive notifications"
        />

        <Text style={styles.subSectionTitle}>Notification Channels</Text>

        <ToggleRow
          title="Email Notifications"
          desc="Receive updates via email"
          value={emailNoti}
          onChange={setEmailNoti}
        />
        <ToggleRow
          title="Push Notifications"
          desc="Receive browser notifications"
          value={pushNoti}
          onChange={setPushNoti}
        />
        <ToggleRow
          title="SMS Notifications"
          desc="Receive text messages"
          value={smsNoti}
          onChange={setSmsNoti}
        />

        <Divider />

        <Text style={styles.subSectionTitle}>Notification Types</Text>

        <ToggleRow
          title="Complaint Updates"
          desc="Status changes on your complaints"
          value={complaintUpdates}
          onChange={setComplaintUpdates}
        />
        <ToggleRow
          title="Lost & Found Alerts"
          desc="When items matching your reports are found"
          value={lostFoundAlerts}
          onChange={setLostFoundAlerts}
        />
        <ToggleRow
          title="General Announcements"
          desc="University-wide announcements"
          value={generalAnnouncements}
          onChange={setGeneralAnnouncements}
        />
      </View>

      {/* HELP & SUPPORT */}
      <View style={styles.card}>
        <SectionHeader icon="help-circle-outline" title="Help & Support" />

        <InfoBox
          title="FAQs"
          desc="Find answers to frequently asked questions"
          action="View FAQs →"
        />

        <InfoBox
          title="Contact Support"
          desc="Get help from our support team"
          action="Email: support@university.edu"
        />

        <InfoBox
          title="User Guide"
          desc="Learn how to use the complaint system"
          action="Read Guide →"
        />

        <InfoBox
          title="Report a Bug"
          desc="Found an issue? Let us know"
          action="Report Issue →"
        />
      </View>

      {/* PRIVACY & SECURITY */}
      <View style={styles.lastcard}>
        <SectionHeader icon="shield-checkmark-outline" title="Privacy & Security" />

        <Text style={styles.paragraph}>
          Your data is protected and handled according to university policies.
          All complaints are confidential and only accessible to authorized
          personnel.
        </Text>

        <View style={styles.rowWrap}>
          <OutlineButton text="Privacy Policy" />
          <OutlineButton text="Terms of Service" />
          <OutlineButton text="Data Export" />
        </View>
      </View>

      {/* LOGOUT */}
      <View style={styles.logoutCard}>
        <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
          <Icon name="log-out-outline" size={22} color="#DC2626" />
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>
      </View>


    </ScrollView>
  );
}

/* ---------------- COMPONENTS ---------------- */

const SectionHeader = ({ icon, title, subtitle }) => (
  <View style={{ marginBottom: 16 }}>
    <View style={styles.headerRow}>
      <Icon name={icon} size={22} color="#0F172A" />
      <Text style={styles.headerTitle}>{title}</Text>
    </View>
    {subtitle && <Text style={styles.headerSubtitle}>{subtitle}</Text>}
  </View>
);

const Label = ({ text }) => <Text style={styles.label}>{text}</Text>;

const Dropdown = ({ value }) => (
  <TouchableOpacity style={styles.dropdown}>
    <Text style={styles.dropdownText}>{value}</Text>
    <Icon name="chevron-down" size={18} color="#64748B" />
  </TouchableOpacity>
);

const ToggleRow = ({ title, desc, value, onChange }) => (
  <View style={styles.toggleRow}>
    <View style={{ flex: 1 }}>
      <Text style={styles.toggleTitle}>{title}</Text>
      <Text style={styles.toggleDesc}>{desc}</Text>
    </View>
    <Switch value={value} onValueChange={onChange} />
  </View>
);

const PrimaryButton = ({ text }) => (
  <TouchableOpacity style={styles.primaryBtn}>
    <Icon name="save-outline" size={18} color="#fff" />
    <Text style={styles.primaryBtnText}>{text}</Text>
  </TouchableOpacity>
);

const InfoBox = ({ title, desc, action }) => (
  <View style={styles.infoBox}>
    <Text style={styles.infoTitle}>{title}</Text>
    <Text style={styles.infoDesc}>{desc}</Text>
    <Text style={styles.infoAction}>{action}</Text>
  </View>
);

const OutlineButton = ({ text }) => (
  <TouchableOpacity style={styles.outlineBtn}>
    <Text style={styles.outlineText}>{text}</Text>
  </TouchableOpacity>
);

const Divider = () => <View style={styles.divider} />;

/* ---------------- STYLES ---------------- */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    padding: 16,

  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    elevation: 2,
  },

  lastcard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    elevation: 2,
  },

  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  headerTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#0F172A",
  },

  headerSubtitle: {
    fontSize: 14,
    color: "#64748B",
    marginTop: 4,
  },

  label: {
    fontSize: 14,
    fontWeight: "600",
    marginTop: 12,
    marginBottom: 6,
    color: "#0F172A",
  },

  input: {
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 12,
    padding: 12,
    fontSize: 15,
  },

  disabledInput: {
    backgroundColor: "#F1F5F9",
    color: "#64748B",
  },

  dropdown: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#2563EB",
    borderRadius: 12,
    padding: 14,
  },

  dropdownText: {
    fontSize: 15,
  },

  primaryBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#2563EB",
    padding: 14,
    borderRadius: 12,
    marginTop: 16,
    gap: 6,
  },

  primaryBtnText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },

  subSectionTitle: {
    fontSize: 15,
    fontWeight: "700",
    marginVertical: 12,
  },

  toggleRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
    gap: 12,
  },

  toggleTitle: {
    fontSize: 15,
    fontWeight: "600",
  },

  toggleDesc: {
    fontSize: 13,
    color: "#64748B",
  },

  divider: {
    height: 1,
    backgroundColor: "#E2E8F0",
    marginVertical: 12,
  },

  infoBox: {
    backgroundColor: "#F1F5F9",
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
  },

  infoTitle: {
    fontSize: 16,
    fontWeight: "700",
  },

  infoDesc: {
    fontSize: 14,
    color: "#64748B",
    marginVertical: 4,
  },

  infoAction: {
    fontSize: 15,
    color: "#2563EB",
    fontWeight: "600",
  },

  paragraph: {
    fontSize: 14,
    color: "#64748B",
    marginBottom: 14,
  },

  rowWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },

  outlineBtn: {
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 14,
  },

  outlineText: {
    fontSize: 14,
    fontWeight: "600",
  },

  logoutCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    marginBottom: 30,
    borderWidth: 1,
    borderColor: "#FECACA",
    elevation: 2
  },

  logoutBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: "#FEF2F2",
  },

  logoutText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#DC2626",
  },


});
