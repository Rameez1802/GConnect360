import React, { useCallback, useState, useContext, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    Image,
    ActivityIndicator
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Ionicons';
import { BASE_URL } from "../../config/api";
import { UserContext } from '../../context/UserContext';
import useTabHeaderTitle from '../../Components/useTabHeaderTitle'
import { RefreshControl } from 'react-native';

export default function ClassroomComplain({ navigation }) {

    const [complaints, setComplaints] = useState([]);
    const { user } = useContext(UserContext);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);

    useTabHeaderTitle(navigation, "Complaints", false);



    /* 🔥 FETCH EVERY TIME SCREEN OPENS */
    useEffect(() => {
        fetchComplaints();
    }, []);

    const fetchComplaints = async () => {
        try {
            if (!refreshing) {
                setLoading(true);
            }

            const res = await fetch(`${BASE_URL}/complaints/user/${user._id}`);
            const data = await res.json();
            setComplaints(data);

        } catch (err) {
            console.log(err);
        } finally {
            setLoading(false);
        }
    };

    /* COUNTS */
    const totalCount = complaints.length;

    const activeCount = complaints.filter(
        c => c.status === "Pending" || c.status === "In Progress"
    ).length;

    const resolvedCount = complaints.filter(
        c => c.status === "Resolved"
    ).length;

    /* LATEST 3 COMPLAINTS */
    const recentComplaints = complaints.slice(0, 3);

    const onRefresh = async () => {
        try {
            setRefreshing(true);
            await fetchComplaints();
        } finally {
            setRefreshing(false);
        }
    };
    return (
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false} refreshControl={
            <RefreshControl
                refreshing={refreshing}
                onRefresh={onRefresh}
                colors={['#2563EB']}
            />
        }>

            {/* TOTAL */}
            <View style={styles.card}>
                <View style={styles.iconBox}>
                    <Icon name="document-text-outline" size={26} color="#2563EB" />
                </View>
                <View>
                    <Text style={styles.count}>{totalCount}</Text>
                    <Text style={styles.label}>Total Complaints</Text>
                </View>
            </View>

            {/* ACTIVE */}
            <View style={styles.card}>
                <View style={styles.iconBox}>
                    <Icon name="time-outline" size={26} color="#2563EB" />
                </View>
                <View>
                    <Text style={styles.count}>{activeCount}</Text>
                    <Text style={styles.label}>Active Complaints</Text>
                </View>
            </View>

            {/* RESOLVED */}
            <View style={styles.card}>
                <View style={styles.iconBox}>
                    <Icon name="checkmark-circle-outline" size={26} color="#2563EB" />
                </View>
                <View>
                    <Text style={styles.count}>{resolvedCount}</Text>
                    <Text style={styles.label}>Resolved Complaints</Text>
                </View>
            </View>

            {/* RAISE */}
            <TouchableOpacity
                style={styles.primaryButton}
                onPress={() => navigation.navigate('RaiseComplain')}
            >
                <Text style={styles.primaryText}>+  Raise New Complaint</Text>
            </TouchableOpacity>

            {/* ACTION BUTTONS */}
            <View style={styles.actionRow}>
                <TouchableOpacity
                    style={styles.secondaryButton}
                    onPress={() => navigation.navigate('ActiveComplaints')}
                >
                    <Text style={styles.secondaryText}>View Active Complaints</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.secondaryButton}
                    onPress={() => navigation.navigate('PastComplaints')}
                >
                    <Text style={styles.secondaryText}>View Past Complaints</Text>
                </TouchableOpacity>
            </View>

            {/* RECENT ACTIVITY */}
            <View style={styles.activityCard}>
                <Text style={styles.recentTitle}>Recent Complaints</Text>

                {loading ? (
                    <View style={styles.loaderRecent}>
                        <ActivityIndicator size="small" color="#2563EB" />
                        <Text style={styles.loadingText}>
                            Loading recent activity
                        </Text>
                    </View>
                ) : recentComplaints.length === 0 ? (
                    <View style={styles.emptyRecent}>
                        <Icon
                            name="time-outline"
                            size={48}
                            color="#CBD5E1"
                        />
                        <Text style={styles.emptyRecentTitle}>
                            No Recent Activity
                        </Text>
                        <Text style={styles.emptyRecentSubtitle}>
                            Your recent complaints will appear here.
                        </Text>
                    </View>
                ) : (
                    recentComplaints.map(item => (
                        <View style={styles.activityItem} key={item._id}>
                            {/* IMAGE */}
                            <View style={styles.imageBox}>
                                {item.image ? (
                                    <Image
                                        source={{ uri: item.image }}
                                        style={styles.image}
                                    />
                                ) : (
                                    <Icon
                                        name="image-outline"
                                        size={26}
                                        color="#94A3B8"
                                    />
                                )}
                            </View>

                            {/* TEXT */}
                            <View style={{ flex: 1 }}>
                                <Text style={styles.activityHeading} numberOfLines={1}>
                                    {item.title}
                                </Text>

                                <View>
                                    <Text style={styles.metaText}>
                                        Location - {item.location}
                                    </Text>
                                    <Text style={styles.metaText}>
                                        Room no. - {item.roomNo}
                                    </Text>
                                </View>
                            </View>

                            {/* STATUS */}
                            <View
                                style={[
                                    styles.statusPill,
                                    item.status === "Pending"
                                        ? styles.pending
                                        : item.status === "In Progress"
                                            ? styles.progress
                                            : styles.resolved
                                ]}
                            >
                                <Text
                                    style={[
                                        styles.statusText,
                                        item.status === "Pending"
                                            ? styles.pendingText
                                            : item.status === "In Progress"
                                                ? styles.progressText
                                                : styles.resolvedText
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
        paddingHorizontal: 16,
        paddingTop: 15
    },

    card: {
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

    count: {
        fontSize: 26,
        fontWeight: '700',
        color: '#0F172A',
    },

    label: {
        fontSize: 14,
        color: '#64748B',
        marginTop: 2,
    },

    primaryButton: {
        backgroundColor: '#2563EB',
        paddingVertical: 14,
        borderRadius: 14,
        alignItems: 'center',
        marginTop: 5,
    },

    primaryText: {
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

    },

    secondaryText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#0F172A',
    },

    activityCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        paddingHorizontal: 14,
        paddingVertical: 6,
        marginTop: 10,
        marginBottom: 35,
        elevation: 2,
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
        marginBottom: 10,
        marginTop: 12
    },

    activityItem: {
        backgroundColor: '#F8FAFC',
        borderRadius: 14,
        padding: 10,
        marginBottom: 10,
        flexDirection: 'row',
        alignItems: 'center',
    },

    imageBox: {
        width: 70,
        height: 70,
        borderRadius: 12,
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

    loaderRecent: {
        alignItems: "center",
        paddingVertical: 30,
    },

    loadingText: {
        fontSize: 13,
        color: "#64748B",
        marginTop: 8,
    },

});
