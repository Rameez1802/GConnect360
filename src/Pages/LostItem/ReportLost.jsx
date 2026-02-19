import {
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
    Image,
    Modal,
    PermissionsAndroid,
    Platform,
    ActivityIndicator
} from "react-native";
import React, { useState } from "react";
import Icon from "react-native-vector-icons/Ionicons";
import { launchCamera, launchImageLibrary } from "react-native-image-picker";
import { BASE_URL } from "../../config/api";
import useTabHeaderTitle from '../../Components/useTabHeaderTitle'


const ReportLost = ({ navigation }) => {

    const [image, setImage] = useState(null);
    const [showPicker, setShowPicker] = useState(false);

    const [title, setTitle] = useState("");
    const [location, setLocation] = useState("");
    const [description, setDescription] = useState("");
    const [contactName, setContactName] = useState("");
    const [contactNumber, setContactNumber] = useState("");

    const [submitting, setSubmitting] = useState(false);
    const [successModal, setSuccessModal] = useState(false);

    useTabHeaderTitle(navigation, "Report lost item", true);

    /* CAMERA PERMISSION */
    const requestCameraPermission = async () => {
        if (Platform.OS === "android") {
            const granted = await PermissionsAndroid.request(
                PermissionsAndroid.PERMISSIONS.CAMERA
            );
            return granted === PermissionsAndroid.RESULTS.GRANTED;
        }
        return true;
    };

    /* CAMERA */
    const openCamera = async () => {
        setShowPicker(false);

        setTimeout(async () => {
            const ok = await requestCameraPermission();
            if (!ok) return;

            launchCamera(
                { mediaType: "photo", quality: 0.7, includeBase64: true },
                (res) => {
                    if (!res.didCancel && !res.errorCode && res.assets?.length > 0) {
                        setImage(res.assets[0]);
                    }
                }
            );
        }, 400);
    };


    const openGallery = () => {
        setShowPicker(false);

        setTimeout(() => {
            launchImageLibrary(
                { mediaType: "photo", quality: 0.5,includeBase64: true },
                (res) => {
                    if (!res.didCancel && !res.errorCode && res.assets?.length > 0) {
                        setImage(res.assets[0]);
                    }
                }
            );
        }, 400);
    };

    /* SUBMIT */
    const submitLostItem = async () => {
        if (!title || !location || !description || !contactName || !contactNumber || !image) {
            return;
        }

        const payload = {
            title,
            location,
            description,
            contactName,
            contactNumber,
            image: image?.base64
                ? `data:image/jpeg;base64,${image.base64}`
                : "",
            status: "Lost",
        };

        try {
            setSubmitting(true);

            const res = await fetch(`${BASE_URL}/lost-items`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });

            if (res.ok) {
                setSuccessModal(true);

                setTitle("");
                setLocation("");
                setDescription("");
                setContactName("");
                setContactNumber("");
                setImage(null);
            }
        } catch (err) {
            console.log(err);
        } finally {
            setSubmitting(false);
        }
    };


    return (
        <View style={styles.container}>
            <View style={styles.card}>

                <Text style={styles.title}>Lost Item Form</Text>

                <Text style={styles.label}>Item name *</Text>
                <TextInput
                    style={styles.inputBox}
                    placeholder="Enter title"
                    placeholderTextColor="#94A3B8"
                    value={title}
                    onChangeText={setTitle}
                />

                <Text style={styles.label}>Location *</Text>
                <TextInput
                    style={styles.inputBox}
                    placeholder="Where item was lost"
                    placeholderTextColor="#94A3B8"
                    value={location}
                    onChangeText={setLocation}
                />

                <Text style={styles.label}>Description *</Text>
                <TextInput
                    style={styles.textArea}
                    multiline
                    textAlignVertical="top"
                    value={description}
                    onChangeText={setDescription}
                    placeholder="Give brief description about the item"
                    placeholderTextColor="#94A3B8"
                />

                <Text style={styles.label}>Whom to contact *</Text>
                <TextInput
                    style={styles.inputBox}
                    placeholder="Name"
                    placeholderTextColor="#94A3B8"
                    value={contactName}
                    onChangeText={setContactName}
                />
                <TextInput
                    style={styles.inputBox}
                    placeholder="Contact no."
                    placeholderTextColor="#94A3B8"
                    value={contactNumber}
                    onChangeText={setContactNumber}
                />

                <Text style={styles.label}>Upload Photo *</Text>

                <TouchableOpacity
                    style={styles.uploadBox}
                    onPress={() => setShowPicker(true)}
                >
                    {!image ? (
                        <>
                            <Icon name="cloud-upload-outline" size={32} color="#64748B" />
                            <Text style={styles.uploadText}>Click to upload</Text>
                        </>
                    ) : (
                        <>
                            <Image
                                source={{ uri: image.uri }}
                                style={styles.previewImage}
                            />
                            <TouchableOpacity
                                style={styles.removeBtn}
                                onPress={() => setImage(null)}
                            >
                                <Icon name="close" size={18} color="#fff" />
                            </TouchableOpacity>
                        </>
                    )}
                </TouchableOpacity>

                <TouchableOpacity
                    style={[
                        styles.submitBtn,
                        submitting && { opacity: 0.7 }
                    ]}
                    onPress={submitLostItem}
                    disabled={submitting}
                >
                    {submitting ? (
                        <ActivityIndicator color="#fff" />
                    ) : (
                        <Text style={styles.submitText}>Submit Complaint</Text>
                    )}
                </TouchableOpacity>

            </View>

            {/* IMAGE PICKER */}
            <Modal transparent visible={showPicker}>
                <View style={styles.modalOverlay}>
                    <View style={styles.modalBox}>
                        <TouchableOpacity style={styles.optionBtn} onPress={openCamera}>
                            <Icon name="camera-outline" size={20} />
                            <Text style={styles.optionText}>Take Photo</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.optionBtn} onPress={openGallery}>
                            <Icon name="image-outline" size={20} />
                            <Text style={styles.optionText}>Choose from Gallery</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[styles.optionBtn, { justifyContent: "center" }]}
                            onPress={() => setShowPicker(false)}
                        >
                            <Text style={{ color: "red" }}>Cancel</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
            <Modal
                transparent
                visible={successModal}
                animationType="fade"
                onRequestClose={() => setSuccessModal(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.successCard}>
                        <View style={styles.successIcon}>
                            <Icon name="checkmark-circle" size={64} color="#16A34A" />
                        </View>

                        <Text style={styles.successTitle}>Lost Item Reported</Text>
                        <Text style={styles.successSubtitle}>
                            Your lost item has been successfully reported.
                        </Text>

                        <TouchableOpacity
                            style={styles.successBtn}
                            onPress={() => setSuccessModal(false)}
                        >
                            <Text style={styles.successBtnText}>Done</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>

        </View>
    );
};

export default ReportLost;




const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F8FAFC",
        padding: 16,
        justifyContent: "center"

    },
    backRow: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 12,
        gap: 6,
    },
    backText: {
        fontSize: 15,
        fontWeight: "500",
    },
    card: {
        backgroundColor: "#fff",
        borderRadius: 16,
        padding: 16,
        borderWidth: 1,
        borderColor: "#E2E8F0",
    },
    title: {
        fontSize: 22,
        fontWeight: "700",
        marginBottom: 16,
    },
    label: {
        fontSize: 14,
        fontWeight: "600",
        marginBottom: 6,
    },
    inputBox: {
        borderWidth: 1,
        borderColor: "#c9cfd7ff",
        backgroundColor: "#F8FAFC",
        borderRadius: 12,
        padding: 14,
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: 10,
    },
    textArea: {
        borderWidth: 1,
        borderColor: "#CBD5E1",
        backgroundColor: "#F8FAFC",
        borderRadius: 14,
        padding: 14,
        height: 80,
        fontSize: 14,
        color: "#0F172A",
        marginBottom: 16,
    },

    uploadBox: {
        borderWidth: 2,
        borderStyle: "dashed",
        borderColor: "#CBD5E1",
        borderRadius: 14,
        height: 180,            // ✅ FIXED HEIGHT
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 24,
        backgroundColor: "#F8FAFC",
        overflow: "hidden",     // ✅ VERY IMPORTANT
    },

    uploadText: {
        fontSize: 14,
        color: "#64748B",
        marginTop: 10,
        fontWeight: "500",
    },

    submitBtn: {
        backgroundColor: "#2563EB",
        paddingVertical: 14,
        borderRadius: 14,
        alignItems: "center",
    },

    submitText: {
        color: "#FFFFFF",
        fontSize: 16,
        fontWeight: "600",
    },

    previewImage: {
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        width: "100%",
        height: "100%",
    },


    removeBtn: {
        position: "absolute",
        top: 8,
        right: 8,
        backgroundColor: "#DC2626",
        width: 26,
        height: 26,
        borderRadius: 13,
        alignItems: "center",
        justifyContent: "center",
    },

    modalOverlay: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.5)",
        justifyContent: "center",
        alignItems: "center",
    },

    modalBox: {
        backgroundColor: "#fff",
        width: "80%",
        borderRadius: 12,
        padding: 16,
    },

    optionBtn: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
        paddingVertical: 12,
    },

    optionText: {
        fontSize: 16,
    },

    successCard: {
        backgroundColor: "#fff",
        borderRadius: 18,
        padding: 24,
        alignItems: "center",
        width: "85%",
    },

    successIcon: {
        marginBottom: 12,
    },

    successTitle: {
        fontSize: 20,
        fontWeight: "700",
        color: "#0F172A",
        marginBottom: 6,
    },

    successSubtitle: {
        fontSize: 14,
        color: "#64748B",
        textAlign: "center",
        marginBottom: 20,
    },

    successBtn: {
        backgroundColor: "#2563EB",
        borderRadius: 14,
        paddingVertical: 12,
        paddingHorizontal: 32,
    },

    successBtnText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "600",
    },




})