import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  ActivityIndicator
} from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import { BASE_URL } from "../../config/api";
import useTabHeaderTitle from '../../Components/useTabHeaderTitle'
import { RefreshControl } from "react-native";

export default function LostItems({ navigation }) {

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);


  useTabHeaderTitle(navigation, "Lost & Found Items",false);

  /* 🔥 FETCH EVERY TIME SCREEN OPENS */
  useEffect(() => {
  fetchLostItems();
}, []);

  const fetchLostItems = async () => {
  try {
    if (!refreshing) {
      setLoading(true);
    }

    const res = await fetch(`${BASE_URL}/lost-items`);
    const data = await res.json();
    setItems(data);

  } catch (err) {
    console.log(err);
  } finally {
    setLoading(false);
  }
};

const onRefresh = async () => {
  try {
    setRefreshing(true);
    await fetchLostItems();
  } finally {
    setRefreshing(false);
  }
};



  /* COUNTS */
  const totalCount = items.length;
  const lostCount = items.filter(i => i.status === "Lost").length;
  const foundCount = items.filter(i => i.status === "Found").length;

  /* RECENT 2 REPORTS */
  const recentReports = items.slice(0, 2);

  return (
    
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false} refreshControl={
    <RefreshControl
      refreshing={refreshing}
      onRefresh={onRefresh}
      colors={["#2563EB"]}
    />
  }>

      {/* STATS */}
      <View style={styles.statsContainer}>
        <StatCard count={totalCount} label="Total Reports" />
        <StatCard count={lostCount} label="Items Lost" />
        <StatCard count={foundCount} label="Items Found" />
      </View>

      {/* REPORT BUTTON */}
      <TouchableOpacity
        style={styles.reportBtn}
        onPress={() => navigation.navigate("ReportLost")}
      >
        <Text style={styles.reportText}>+ Report Lost Item</Text>
      </TouchableOpacity>

      {/* ACTION BUTTONS */}
      <View style={styles.actionRow}>
        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={() => navigation.navigate("ViewLost")}
        >
          <Text style={styles.secondaryText}>View Lost Reports</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={() => navigation.navigate("ViewFound")}
        >
          <Text style={styles.secondaryText}>View Found Reports</Text>
        </TouchableOpacity>
      </View>

      {/* RECENT */}
      
<Text style={styles.recentTitle}>Recent Reports</Text>

{loading ? (
  <View style={styles.recentLoader}>
    <ActivityIndicator size="small" color="#2563EB" />
    <Text style={styles.loadingText}>
      Loading recent reports...
    </Text>
  </View>
) : recentReports.length === 0 ? (
  <View style={styles.emptyRecent}>
    <Icon
      name="cube-outline"
      size={52}
      color="#CBD5E1"
    />
    <Text style={styles.emptyRecentTitle}>
      No Recent Reports
    </Text>
    <Text style={styles.emptyRecentSubtitle}>
      Lost and found reports will appear here.
    </Text>
  </View>
) : (
  recentReports.map(item => (
    <ItemCard
      key={item._id}
      title={item.title}
      desc={item.description}
      location={item.location}
      date={new Date(item.createdAt).toDateString()}
      status={item.status}
      image={item.image}
    />
  ))
)}



    </ScrollView>
  );
}

/* ---------- COMPONENTS ---------- */

const StatCard = ({ count, label }) => (
  <View style={styles.statCard}>
    <View style={styles.iconBox}>
      <Icon name="cube-outline" size={26} color="#2563EB" />
    </View>
    <View>
      <Text style={styles.statCount}>{count}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  </View>
);

const ItemCard = ({ title, desc, location, date, status, image }) => (
  <View style={styles.itemCardHorizontal}>

    {/* LEFT CONTENT */}
    <View style={styles.leftContent}>
      <Text style={styles.itemTitle}>{title}</Text>
      <Text style={styles.itemDesc}>{desc}</Text>

      <View style={styles.meta}>
        <Meta icon="location-outline" text={location} />
        <Meta icon="calendar-outline" text={date} />
      </View>
    </View>

    {/* RIGHT IMAGE OR ICON */}
    <View style={styles.itemImageRight}>
      {image ? (
        <Image source={{ uri: image }} style={styles.image} />
      ) : (
        <Icon name="image-outline" size={28} color="#94A3B8" />
      )}
    </View>

    {/* STATUS */}
    <View
      style={[
        styles.statusBadge,
        status === "Lost" ? styles.lost : styles.found,
      ]}
    >
      <Text
        style={[
          styles.statusText,
          status === "Lost"
            ? { color: "#DC2626" }
            : { color: "#16A34A" },
        ]}
      >
        {status}
      </Text>
    </View>
  </View>
);

const Meta = ({ icon, text }) => (
  <View style={styles.metaRow}>
    <Icon name={icon} size={16} color="#64748B" />
    <Text style={styles.metaText}>{text}</Text>
  </View>
);

/* ---------- STYLES ---------- */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    paddingHorizontal: 16,
    paddingTop: 15,

  },

  statCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    elevation: 2,
  },

  iconBox: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#EAF0FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },

  statCount: {
    fontSize: 26,
    fontWeight: '700',
    color: '#0F172A',
  },

  statLabel: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 2,
  },

  reportBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#2563EB",
    paddingVertical: 14,
    borderRadius: 14,
    width: "100%",
    gap: 6,
    marginTop: 5

  },

  reportText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },

  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },

  secondaryButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    alignItems: 'center',
    marginHorizontal: 6,
    backgroundColor: '#e7e7e7cb',
    marginBottom: 20

  },

  secondaryText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0F172A',
  },

  recentTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0F172A',
    marginLeft: 8,
    marginBottom: 10
  },
  itemCardHorizontal: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 12,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 13,
    elevation: 2,
    position: "relative",
  },

  itemImageRight: {
    width: 110,
    height: 110,
    borderRadius: 12,
    backgroundColor: "#E5E7EB",
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },

  image: {
    width: "100%",
    height: "100%",
  },

  leftContent: {
    flex: 1,
    paddingRight: 10,
  },

  statusBadge: {
    position: "absolute",
    bottom: 10,
    right: 10,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
  },



  statusText: {
    fontSize: 12,
    fontWeight: "600",
  },

  lost: {
    backgroundColor: "#FEE2E2",
    color: "#DC2626",
  },

  found: {
    backgroundColor: "#DCFCE7",
    color: "#16A34A",
  },

  itemTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#0F172A",
  },

  itemDesc: {
    fontSize: 14,
    color: "#64748B",
    marginVertical: 4,
  },

  meta: {
    marginTop: 8,
    gap: 6,
  },

  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  metaText: {
    fontSize: 13,
    color: "#64748B",
  },

  emptyRecent: {
  alignItems: "center",
  paddingVertical: 30,
},

emptyRecentTitle: {
  fontSize: 16,
  fontWeight: "700",
  color: "#0F172A",
  marginTop: 10,
},

emptyRecentSubtitle: {
  fontSize: 13,
  color: "#64748B",
  marginTop: 4,
  textAlign: "center",
  paddingHorizontal: 20,
},
recentLoader: {
  alignItems: "center",
  paddingVertical: 25,
},

loadingText: {
  fontSize: 13,
  color: "#64748B",
  marginTop: 8,
},


});
