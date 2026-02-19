import React, { useCallback, useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    Image,
    TouchableOpacity,
    Modal,
    ActivityIndicator
} from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import Icon from "react-native-vector-icons/Ionicons";
import { BASE_URL } from "../../config/api";
import useTabHeaderTitle from '../../Components/useTabHeaderTitle'


/* 🔹 CARD */
const ItemCard = ({ item, onPress }) => (
    <TouchableOpacity
        style={styles.itemCardHorizontal}
        activeOpacity={0.85}
        onPress={() => onPress(item)}
    >
        <View style={styles.leftContent}>
            <Text style={styles.itemTitle} numberOfLines={1}>
                {item.title}
            </Text>
            <Text style={styles.itemDesc} numberOfLines={2}>
                {item.description}
            </Text>

            <View style={styles.meta}>
                <Meta icon="location-outline" text={item.location} />
                <Meta
                    icon="calendar-outline"
                    text={new Date(item.createdAt).toDateString()}
                />
            </View>
        </View>

        <View style={styles.itemImageRight}>
            {item.image ? (
                <Image source={{ uri: item.image }} style={styles.image} />
            ) : (
                <Icon name="image-outline" size={28} color="#94A3B8" />
            )}
        </View>

        <View style={[styles.statusBadge, styles.lost]}>
            <Text style={[styles.statusText, { color: "#DC2626" }]}>
                {item.status}
            </Text>
        </View>
    </TouchableOpacity>
);

/* 🔹 META ROW */
const Meta = ({ icon, text }) => (
    <View style={styles.metaRow}>
        <Icon name={icon} size={16} color="#64748B" />
        <Text style={styles.metaText}>{text}</Text>
    </View>
);

export default function ViewLost({ navigation }) {
    const [items, setItems] = useState([]);
    const [selectedItem, setSelectedItem] = useState(null);
    const [loading, setLoading] = useState(true);


    useTabHeaderTitle(navigation, "Items Lost", true);

    useFocusEffect(
        useCallback(() => {
            fetchLostItems();
        }, [])
    );

    const fetchLostItems = async () => {
    try {
        setLoading(true);

        const res = await fetch(`${BASE_URL}/lost-items/lost`);
        const data = await res.json();
        setItems(data);

    } catch (err) {
        console.log(err);
    } finally {
        setLoading(false);
    }
};


    return (
        <>
            <ScrollView
    style={styles.container}
    showsVerticalScrollIndicator={false}
    contentContainerStyle={
        loading
            ? styles.loaderContainer
            : items.length === 0 && styles.emptyContainer
    }
>
    {loading ? (
        <View style={styles.loaderBox}>
            <ActivityIndicator size="large" color="#2563EB" />
            <Text style={styles.loadingText}>
                Loading lost items...
            </Text>
        </View>
    ) : items.length === 0 ? (
        <View style={styles.emptyState}>
            <Icon
                name="search-outline"
                size={56}
                color="#CBD5E1"
            />
            <Text style={styles.emptyTitle}>
                No Lost Items
            </Text>
            <Text style={styles.emptySubtitle}>
                Lost item reports will appear here once submitted.
            </Text>
        </View>
    ) : (
        items.map((item) => (
            <ItemCard
                key={item._id}
                item={item}
                onPress={setSelectedItem}
            />
        ))
    )}
</ScrollView>



            {/* 🔹 MODAL */}
            <Modal
                transparent
                visible={!!selectedItem}
                animationType="fade"
                onRequestClose={() => setSelectedItem(null)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalCard}>
                        {/* IMAGE */}
                        {selectedItem?.image ? (
                            <Image
                                source={{ uri: selectedItem.image }}
                                style={styles.modalImage}
                            />
                        ) : (
                            <View style={styles.noImage}>
                                <Icon name="image-outline" size={40} color="#94A3B8" />
                            </View>
                        )}

                        {/* CLOSE */}
                        <TouchableOpacity
                            style={styles.closeBtn}
                            onPress={() => setSelectedItem(null)}
                        >
                            <Icon name="close" size={22} color="#fff" />
                        </TouchableOpacity>

                        {/* DETAILS */}
                        <View style={styles.modalContent}>
                            <Text style={styles.modalTitle}>
                                {selectedItem?.title}
                            </Text>

                            <Text style={styles.modalText}>
                                📍 Location: {selectedItem?.location}
                            </Text>

                            <Text style={styles.modalText}>
                                📅 Date: {new Date(selectedItem?.createdAt).toDateString()}
                            </Text>

                            <Text style={styles.modalDesc}>
                                📝 Description: {selectedItem?.description || "No description provided"}
                            </Text>

                            <View style={styles.divider} />

                            <Text style={styles.contactTitle}>Contact Details</Text>

                            <Text style={styles.contactText}>
                                👤 Name: {selectedItem?.contactName || "Not provided"}
                            </Text>

                            <Text style={styles.contactText}>
                                📞 Phone: {selectedItem?.contactNumber || "Not provided"}
                            </Text>

                            <View style={[styles.statusBadge, styles.lost]}>
                                <Text style={[styles.statusText, { color: "#DC2626" }]}>
                                    {selectedItem?.status}
                                </Text>
                            </View>
                        </View>

                    </View>
                </View>
            </Modal>
        </>
    );
}

/* 🔹 STYLES */
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F8FAFC",
        padding: 16,
    },

    itemCardHorizontal: {
        backgroundColor: "#fff",
        borderRadius: 16,
        padding: 12,
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 10,
        elevation: 2,
        position: "relative",
    },

    leftContent: {
        flex: 1,
        paddingRight: 10,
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
    },

    /* 🔹 MODAL */
    modalOverlay: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.5)",
        justifyContent: "center",
        alignItems: "center",
    },

    modalCard: {
        width: "90%",
        backgroundColor: "#fff",
        borderRadius: 16,
        overflow: "hidden",
    },

    modalImage: {
        width: "100%",
        height: 220,
    },

    noImage: {
        height: 220,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#F1F5F9",
    },

    closeBtn: {
        position: "absolute",
        top: 10,
        right: 10,
        backgroundColor: "#DC2626",
        borderRadius: 20,
        padding: 6,
    },

    modalContent: {
        padding: 16,
    },

    modalTitle: {
        fontSize: 18,
        fontWeight: "700",
        marginBottom: 8,
    },

    modalText: {
        fontSize: 14,
        color: "#475569",
        marginBottom: 5,
    },

    modalDesc: {
        fontSize: 14,
        color: "#0F172A",
        marginVertical: 10,
        marginTop:0
    },

    divider: {
        height: 1,
        backgroundColor: "#E5E7EB",
        marginVertical: 12,
    },

    contactTitle: {
        fontSize: 16,
        fontWeight: "700",
        marginBottom: 6,
        color: "#0F172A",
    },

    contactText: {
        fontSize: 14,
        color: "#334155",
        marginBottom: 4,
    },

    emptyContainer: {
        flexGrow: 1,
        justifyContent: "center",
    },

    emptyState: {
        alignItems: "center",
        marginTop: -40,
    },

    emptyTitle: {
        fontSize: 18,
        fontWeight: "700",
        color: "#0F172A",
        marginTop: 12,
    },

    emptySubtitle: {
        fontSize: 14,
        color: "#64748B",
        marginTop: 6,
        textAlign: "center",
        paddingHorizontal: 30,
    },
    loaderContainer: {
    flexGrow: 1,
    justifyContent: "center",
},

loaderBox: {
    alignItems: "center",
},

loadingText: {
    fontSize: 14,
    color: "#64748B",
    marginTop: 10,
},



});
