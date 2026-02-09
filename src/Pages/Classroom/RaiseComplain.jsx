import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import Icon from "react-native-vector-icons/Ionicons";


const categories = [
  {
    title: "Classroom & Infrastructure",
    description:
      "Issues related to classrooms, labs, equipment, and facilities",
    icon: "school-outline",
    color: "#4F7DF3",
  },
  {
    title: "Parking & Vehicles",
    description:
      "Parking violations, vehicle issues, and parking space complaints",
    icon: "car-outline",
    color: "#4FB6A0",
  },
  {
    title: "Harassment & Ragging",
    description:
      "Report harassment, bullying, ragging, or discrimination",
    icon: "warning-outline",
    color: "#E2554F",
  },

  {
    title: "Mess & Food Services",
    description:
      "Food quality, hygiene, pricing, and mess service issues",
    icon: "restaurant-outline",
    color: "#E6B93D",
  },
  {
    title: "Transportation",
    description:
      "Bus routes, schedules, driver behavior, and transport facilities",
    icon: "bus-outline",
    color: "#9B6CF3",
  },
  {
    title: "Academic & Administration",
    description:
      "Registration, fees, certificates, and administrative processes",
    icon: "document-text-outline",
    color: "#8B5CF6",
  },
  {
    title: "General Complaints",
    description:
      "Any other issues not covered by specific categories",
    icon: "clipboard-outline",
    color: "#6B7280",
  },
];

export default function RaiseComplain({ navigation }) {
  const categoryToScreen = {
    "Classroom & Infrastructure": "Classroom",
    "Parking & Vehicles": "Parking",
    "Harassment & Ragging": "Harassment",
    "Mess & Food Services": "Canteen",
    "Transportation": "Transport",
    "Academic & Administration": "Academic",
    "General Complaints": "General",
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
      {/* HEADER */}
      <Text style={styles.heading}>How can we help you today?</Text>
      <Text style={styles.subHeading}>
        Select the type of complaint you want to raise. Your concerns matter to us.
      </Text>

      {/* CATEGORY LIST */}
      {categories.map((item, index) => (
        <TouchableOpacity
          key={index}
          style={styles.card}
          activeOpacity={0.8}
          onPress={() => {
            const screen = categoryToScreen[item.title];

            if (screen) {
              navigation.navigate(screen, {
                category: item.title,
              });
            }
          }}
        >
          <View style={[styles.iconBox, { backgroundColor: item.color }]}>
            <Icon name={item.icon} size={26} color="#fff" />
          </View>

          <View style={styles.textBox}>
            <Text style={styles.cardTitle}>{item.title}</Text>
            <Text style={styles.cardDesc}>{item.description}</Text>
          </View>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    padding: 16,

  },

  heading: {
    fontSize: 24,
    fontWeight: "700",
    color: "#0F172A",
    textAlign: "center",
    marginBottom: 10,
  },

  subHeading: {
    fontSize: 15,
    color: "#64748B",
    textAlign: "center",
    marginBottom: 24,
    lineHeight: 22,
  },

  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },

  iconBox: {
    width: 52,
    height: 52,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
  },

  textBox: {
    flex: 1,
  },

  cardTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#0F172A",
    marginBottom: 4,
  },

  cardDesc: {
    fontSize: 14,
    color: "#64748B",
    lineHeight: 20,
  },
});
