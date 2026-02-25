import React, { useCallback, useState, useContext, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, ActivityIndicator } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Ionicons';
import { UserContext } from '../../context/UserContext';
import { BASE_URL } from "../../config/api";
import { RefreshControl } from 'react-native';

export default function Dashboard() {

  const [complaints, setComplaints] = useState([]);
  const [lostItems, setLostItems] = useState([]);
  const { user } = useContext(UserContext);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  if (!user) {
    return null;
  }

  useEffect(() => {
    loadDashboard();
  }, []);


  const loadDashboard = async () => {
    try {
      // Only show loading if it's first time
      if (!refreshing) {
        setLoading(true);
      }

      const [complaintsRes, lostItemsRes] = await Promise.all([
        fetch(`${BASE_URL}/complaints/user/${user._id}`),
        fetch(`${BASE_URL}/lost-items`)
      ]);

      const complaintsData = await complaintsRes.json();
      const lostItemsData = await lostItemsRes.json();

      setComplaints(complaintsData);
      setLostItems(lostItemsData);

    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };


  /* COUNTS */
  const pendingCount = complaints.filter(
    c => c.status === "Pending" || c.status === "In Progress"
  ).length;

  const resolvedCount = complaints.filter(
    c => c.status === "Resolved"
  ).length;

  const lostCount = lostItems.filter(i => i.status === "Lost").length;
  const foundCount = lostItems.filter(i => i.status === "Found").length;

  const totalCount = complaints.length + lostItems.length;

  /* RECENT ACTIVITY (MAX 10) */
  const recentActivity = [
    ...complaints.map(c => ({
      id: c._id,
      title: c.title,
      meta1: `Location - ${c.location}`,
      meta2: `Room no. - ${c.roomNo}`,
      status: c.status,
      image: c.image || null,
      createdAt: new Date(c.createdAt),
    })),
    ...lostItems.map(i => ({
      id: i._id,
      title: i.title,
      meta1: i.description,
      meta2: `Location: ${i.location}`,
      status: i.status,
      image: i.image || null,
      createdAt: new Date(i.createdAt),
    })),
  ]
    .sort((a, b) => b.createdAt - a.createdAt)
    .slice(0, 10);

  const StatCard = ({ title, value, icon, color, bg, full }) => (
    <View style={[styles.statCard, full && styles.fullWidth]}>
      <View>
        <Text style={styles.statTitle}>{title}</Text>
        <Text style={styles.statValue}>{value}</Text>
      </View>
      <View style={[styles.statIcon, { backgroundColor: bg }]}>
        <Icon name={icon} size={24} color={color} />
      </View>
    </View>
  );
  const onRefresh = async () => {
    try {
      setRefreshing(true);
      await loadDashboard();
    } finally {
      setRefreshing(false);
    }
  };

  return (
    <ScrollView style={styles.container}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
          colors={['#2563EB']}
        />
      }>

      {/* ================= PROFILE CARD ================= */}

      <View style={styles.profileCard}>

        {/* HEADING */}
        <Text style={styles.profileHeading}>Profile Details</Text>

        <View style={styles.profileRow}>

          {/* LEFT – PROFILE IMAGE */}
          <View style={styles.avatar}>
            {user?.profilePhoto ? (
              <Image
                source={{ uri: user.profilePhoto }}
                style={styles.avatarImage}
              />
            ) : (
              <Icon name="person-outline" size={45} color="#2563EB" />
            )}
          </View>

          {/* RIGHT – USER DETAILS */}
          <View style={styles.detailsContainer}>

            <View style={styles.detailItem}>
              <Text style={styles.detailLabel}>Name</Text>
              <Text style={styles.detailValue}>
                {user.firstName} {user.lastName}
              </Text>
            </View>

            <View style={styles.detailItem}>
              <Text style={styles.detailLabel}>Admission No.</Text>
              <Text style={styles.detailValue}>
                {user.admissionNo}
              </Text>
            </View>

            <View style={styles.detailItem}>
              <Text style={styles.detailLabel}>Mobile No.</Text>
              <Text style={styles.detailValue}>
                {user.phone}
              </Text>
            </View>

          </View>

        </View>
      </View>


      {/* ================= STATS ================= */}

      {/* TOTAL – FULL WIDTH */}
      <StatCard
        title="Total"
        value={totalCount}
        icon="document-text-outline"
        color="#2563EB"
        bg="#EAF0FF"
        full
      />

      {/* PENDING & RESOLVED */}
      <View style={styles.row}>
        <StatCard title="Pending" value={pendingCount} icon="time-outline" color="#F59E0B" bg="#FFF3E0" />
        <StatCard title="Resolved" value={resolvedCount} icon="checkmark-circle-outline" color="#22C55E" bg="#E8F5E9" />
      </View>

      {/* LOST & FOUND */}
      <View style={styles.row}>
        <StatCard title="Items Lost" value={lostCount} icon="search-outline" color="#DC2626" bg="#FEE2E2" />
        <StatCard title="Items Found" value={foundCount} icon="checkmark-done-outline" color="#16A34A" bg="#DCFCE7" />
      </View>

      {/* ================= RECENT ACTIVITY ================= */}
      <View style={styles.activityCard}>
        <Text style={styles.recentTitle}>Recent Activity</Text>

        {loading ? (
          <View style={styles.loaderBox}>
            <ActivityIndicator size="small" color="#2563EB" />
            <Text style={styles.loadingText}>
              Loading activity
            </Text>
          </View>
        ) : recentActivity.length === 0 ? (
          <View style={styles.emptyRecent}>
            <Icon
              name="time-outline"
              size={52}
              color="#CBD5E1"
            />
            <Text style={styles.emptyRecentTitle}>
              No Recent Activity
            </Text>
            <Text style={styles.emptyRecentSubtitle}>
              Complaints and lost items activity will appear here.
            </Text>
          </View>
        ) : (
          recentActivity.map(item => (
            <View style={styles.activityItem} key={item.id}>
              {/* LEFT IMAGE */}
              <View style={styles.imageBox}>
                {item.image ? (
                  <Image source={{ uri: item.image }} style={styles.image} />
                ) : (
                  <Icon name="image-outline" size={26} color="#94A3B8" />
                )}
              </View>

              {/* CONTENT */}
              <View style={{ flex: 1 }}>
                <Text style={styles.activityHeading} numberOfLines={1}>
                  {item.title}
                </Text>
                <Text style={styles.metaText}>{item.meta1}</Text>
                <Text style={styles.metaText}>{item.meta2}</Text>
              </View>

              {/* STATUS */}
              <View
                style={[
                  styles.statusPill,
                  item.status === "Resolved" || item.status === "Found"
                    ? styles.resolved
                    : item.status === "In Progress"
                      ? styles.progress
                      : styles.pending,
                ]}
              >
                <Text
                  style={[
                    styles.statusText,
                    item.status === "Resolved" || item.status === "Found"
                      ? styles.resolvedText
                      : item.status === "In Progress"
                        ? styles.progressText
                        : styles.pendingText,
                  ]}
                >
                  {item.status}
                </Text>
              </View>
            </View>
          ))
        )}
      </View>



    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    padding: 16,
  },

  profileCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 18,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },

  profileHeading: {
    fontSize: 18,
    fontWeight: "700",
    color: "#0F172A",
    marginBottom: 14,
  },

  profileRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "#EEF2FF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 48,
    marginLeft: 15,
    overflow: "hidden",
  },

  avatarImage: {
    width: "100%",
    height: "100%",
  },

  detailsContainer: {
    flex: 1,
  },

  detailItem: {
    marginBottom: 10,
  },

  detailLabel: {
    fontSize: 12,
    color: "#64748B",
  },

  detailValue: {
    fontSize: 16,
    fontWeight: "600",
    color: "#0F172A",
  },

  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  statCard: {
    width: "48%",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  statTitle: {
    fontSize: 14,
    color: "#64748B",
    marginBottom: 6,
  },

  statValue: {
    fontSize: 28,
    fontWeight: "700",
    color: "#0F172A",
  },

  statExtra: {
    fontSize: 13,
    color: "#22C55E",
    marginTop: 4,
  },

  positive: {
    fontSize: 12,
    color: '#22C55E',
    fontWeight: '600',
  },

  statIcon: {
    width: 46,
    height: 46,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",

  },

  activityCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 12,
    elevation: 2,
    gap: 10,
    marginBottom: 35
  },

  activityTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 12,
    marginTop: 10
  },
  recentTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0F172A',
  },

  activityItem: {
    backgroundColor: '#F8FAFC',
    borderRadius: 14,
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },

  activityHeading: {
    fontSize: 15,
    fontWeight: '600',
    color: '#0F172A',
    marginBottom: 6,
  },

  metaText: {
    fontSize: 13,
    color: '#64748B',
  },


  statusPill: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginLeft: 8,
    alignSelf: "flex-end"
  },

  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },

  pending: {
    backgroundColor: '#ffe0e0ff',
  },
  pendingText: {
    color: '#f50b0bff',
  },

  progress: {
    backgroundColor: '#FFF3E0',
  },
  progressText: {
    color: '#F59E0B',
  },

  resolved: {
    backgroundColor: '#E8F5E9',
  },
  resolvedText: {
    color: '#22C55E',
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  fullWidth: {
    width: "100%",
  },

  imageBox: {
    width: 60,
    height: 60,
    borderRadius: 14,
    backgroundColor: "#E5E7EB",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
    overflow: "hidden",
  },

  image: {
    width: "100%",
    height: "100%",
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

  loaderBox: {
    alignItems: "center",
    paddingVertical: 30,
  },

  loadingText: {
    fontSize: 13,
    color: "#64748B",
    marginTop: 8,
  },

});

