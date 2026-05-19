import React, { useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    ActivityIndicator,
    Image,
    ScrollView,
    Alert,
    Modal
} from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import { launchCamera } from "react-native-image-picker";
import { BASE_URL } from "../../config/api";
import DropdownModal from "../../Components/DropdownModal";

export default function SignUp({ navigation }) {
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [admissionNo, setAdmissionNo] = useState("");
    const [role, setRole] = useState("Student");
    const [roleModal, setRoleModal] = useState(false);
    const [profilePhoto, setProfilePhoto] = useState(null);
    const [idFront, setIdFront] = useState(null);
    const [idBack, setIdBack] = useState(null);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const [successModal, setSuccessModal] = useState(false);
    const [otpUrl, setOtpUrl] = useState(null);

    /* 📸 Camera Function */
    const openCamera = (type) => {
        const options = {
            mediaType: "photo",
            quality: 0.7,
            includeBase64: true, // IMPORTANT
        };

        launchCamera(options, (response) => {
            if (response.didCancel || response.errorCode) return;

            const base64Image = `data:${response.assets[0].type};base64,${response.assets[0].base64}`;

            if (type === "profile") setProfilePhoto(base64Image);
            if (type === "front") setIdFront(base64Image);
            if (type === "back") setIdBack(base64Image);
        });
    };

    /* ✅ Handle Signup */
    const handleSignUp = async () => {
        if (
            !name ||
            phone.length !== 10 ||
            !admissionNo ||
            !profilePhoto ||
            !idFront ||
            !idBack
        ) {
            setError("Please fill all fields and upload all photos");
            return;
        }

        setLoading(true);
        setError("");

        try {
            const res = await fetch(`${BASE_URL}/auth/register`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    name,
                    phone,
                    admissionNo,
                    role,
                    profilePhoto,
                    idFront,
                    idBack,
                }),
            });

            const data = await res.json();

            if (!res.ok) {
                setError(data.message || "Registration failed");
                return;
            }
            setOtpUrl(data.otpauth_url);
            setSuccessModal(true)

        } catch (err) {
            setError("Server error");
        } finally {
            setLoading(false);
        }
    };

    return (
        <ScrollView style={styles.container}>

            {/* Top Header */}
            <View style={styles.topSection}>
                <Icon name="person-add-outline" size={60} color="#fff" />
                <Text style={styles.appName}>GConnect360</Text>
            </View>

            {/* White Card */}
            <View style={styles.card}>

                <ScrollView showsVerticalScrollIndicator={false}>

                    <Text style={styles.welcome}>Create Account</Text>

                    {/* Name */}
                    <View style={styles.inputWrapper}>
                        <Icon name="person-outline" size={20} color="#6B7280" />
                        <TextInput
                            style={styles.input}
                            placeholder="Your name"
                            value={name}
                            onChangeText={setName}
                            placeholderTextColor="#9CA3AF"
                        />
                    </View>


                    {/* Phone */}
                    <View style={styles.inputWrapper}>
                        <Icon name="call-outline" size={20} color="#6B7280" />
                        <TextInput
                            style={styles.input}
                            placeholder="Mobile Number"
                            keyboardType="number-pad"
                            maxLength={10}
                            value={phone}
                            onChangeText={setPhone}
                            placeholderTextColor="#9CA3AF"
                        />
                    </View>

                    {/* Admission No */}
                    <View style={styles.inputWrapper}>
                        <Icon name="card-outline" size={20} color="#6B7280" />
                        <TextInput
                            style={styles.input}
                            placeholder="Admission Number"
                            value={admissionNo}
                            onChangeText={(t) => {
                                const value = t.toUpperCase();
                                setAdmissionNo(value);
                            }}
                            placeholderTextColor="#9CA3AF"
                        />
                    </View>

                    {/* Role */}
                    {/* ROLE */}
                    <Text style={styles.roleLabel}>
                        Select Role
                    </Text>

                    <TouchableOpacity
                        style={styles.dropdownSelector}

                        activeOpacity={0.8}

                        onPress={() =>
                            setRoleModal(true)
                        }
                    >

                        <View style={styles.dropdownLeft}>

                            <Icon
                                name="people-outline"
                                size={20}
                                color="#6B7280"
                            />

                            <Text style={styles.dropdownValue}>
                                {role}
                            </Text>

                        </View>

                        <Icon
                            name="chevron-down"
                            size={20}
                            color="#6B7280"
                        />

                    </TouchableOpacity>

                    {/* Profile Photo Button */}
                    <TouchableOpacity
                        style={[
                            styles.photoButton,
                            profilePhoto && styles.photoSuccess
                        ]}
                        onPress={() => openCamera("profile")}
                    >
                        <Text style={styles.photoText}>
                            {profilePhoto ? "Profile Photo Captured ✓" : "Take Profile Photo"}
                        </Text>
                    </TouchableOpacity>

                    {profilePhoto && (
                        <TouchableOpacity
                            style={styles.removeButton}
                            onPress={() => setProfilePhoto(null)}
                        >
                            <Text style={styles.removeText}>Remove Photo</Text>
                        </TouchableOpacity>
                    )}

                    {/* ID Front */}
                    <TouchableOpacity
                        style={[
                            styles.photoButton,
                            idFront && styles.photoSuccess
                        ]}
                        onPress={() => openCamera("front")}
                    >
                        <Text style={styles.photoText}>
                            {idFront ? "ID Front Captured ✓" : "Capture ID Card (Front)"}
                        </Text>
                    </TouchableOpacity>

                    {idFront && (
                        <TouchableOpacity
                            style={styles.removeButton}
                            onPress={() => setIdFront(null)}
                        >
                            <Text style={styles.removeText}>Remove Photo</Text>
                        </TouchableOpacity>
                    )}

                    {/* ID Back */}
                    <TouchableOpacity
                        style={[
                            styles.photoButton,
                            idBack && styles.photoSuccess
                        ]}
                        onPress={() => openCamera("back")}
                    >
                        <Text style={styles.photoText}>
                            {idBack ? "ID Back Captured ✓" : "Capture ID Card (Back)"}
                        </Text>
                    </TouchableOpacity>

                    {idBack && (
                        <TouchableOpacity
                            style={styles.removeButton}
                            onPress={() => setIdBack(null)}
                        >
                            <Text style={styles.removeText}>Remove Photo</Text>
                        </TouchableOpacity>
                    )}

                    {error !== "" && (
                        <Text style={styles.error}>{error}</Text>
                    )}

                    {/* Sign Up Button */}
                    <TouchableOpacity
                        style={[styles.button, loading && { opacity: 0.7 }]}
                        onPress={handleSignUp}
                        disabled={loading}
                    >
                        {loading ? (
                            <ActivityIndicator color="#fff" />
                        ) : (
                            <Text style={styles.buttonText}>Sign Up</Text>
                        )}
                    </TouchableOpacity>

                    {/* Login Option */}
                    <View style={styles.createAccountRow}>
                        <Text style={styles.createText}>
                            Already have an account?{" "}
                        </Text>

                        <TouchableOpacity
                            onPress={() => navigation.navigate("Login")}
                            activeOpacity={0.7}
                        >
                            <Text style={styles.linkText}>
                                Login
                            </Text>
                        </TouchableOpacity>
                    </View>

                </ScrollView>
            </View>
            <DropdownModal
                visible={roleModal}

                items={[
                    "Student",
                    "Faculty",
                    "Staff",
                    "Security Guard",
                ]}

                selected={role}

                onSelect={(item) => {

                    setRole(item);

                    setRoleModal(false);
                }}

                onClose={() =>
                    setRoleModal(false)
                }
            />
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

                        <Text style={styles.successTitle}>Registration Submitted</Text>
                        <Text style={styles.successSubtitle}>
                            Your account has been created successfully.
                            Please wait for admin approval before logging in.
                        </Text>

                        <TouchableOpacity
                            style={styles.successBtn}
                            onPress={() => {

                                setSuccessModal(false);
                                navigation.navigate("SetupAuthenticator", {
                                    otpUrl: otpUrl,
                                });
                            }}
                        >
                            <Text style={styles.successBtnText}>Done</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
        </ScrollView>
    );
}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F1F5F9",
    },

    /* Top Blue Section */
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

    /* White Card */
    card: {
        backgroundColor: "#FFFFFF",
        marginHorizontal: 20,
        marginTop: -60,
        marginBottom: 50,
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
        marginBottom: 8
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

    photoButton: {
        backgroundColor: "#E0E7FF",
        height: 50,
        borderRadius: 15,
        justifyContent: "center",
        alignItems: "center",
        marginTop: 15,
    },

    photoSuccess: {
        backgroundColor: "#D1FAE5",
    },

    photoText: {
        color: "#124aab",
        fontWeight: "700",
    },

    removeButton: {
        alignItems: "center",
        marginTop: 8,
    },

    removeText: {
        color: "#DC2626",
        fontWeight: "600",
        fontSize: 13,
    },

    preview: {
        width: "100%",
        height: 150,
        borderRadius: 15,
        marginTop: 10,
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
    modalOverlay: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.5)",
        justifyContent: "center",
        alignItems: "center",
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
        backgroundColor: "#124aab",
        borderRadius: 14,
        paddingVertical: 12,
        paddingHorizontal: 32,
    },

    successBtnText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "600",
    },

    roleLabel: {
        fontSize: 14,
        fontWeight: "700",
        color: "#374151",
        marginTop: 14,
        marginBottom: 10,
    },

    roleLabel: {
        fontSize: 14,
        fontWeight: "700",
        color: "#374151",
        marginTop: 14,
        marginBottom: 10,
    },

    dropdownSelector: {
        height: 55,

        backgroundColor: "#F3F4F6",

        borderRadius: 15,

        paddingHorizontal: 15,

        flexDirection: "row",

        alignItems: "center",

        justifyContent: "space-between",

        marginBottom: 8,
    },

    dropdownLeft: {
        flexDirection: "row",
        alignItems: "center",
    },

    dropdownValue: {
        marginLeft: 10,

        fontSize: 15,

        color: "#111827",

        fontWeight: "500",
    },

});