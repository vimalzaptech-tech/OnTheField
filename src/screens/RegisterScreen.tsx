import React, { useState } from "react";
import { useNavigation, useRoute, RouteProp } from "@react-navigation/native";
import { AuthStackParamList } from "../navigation/AuthNavigator";
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    StatusBar,
    Dimensions,
    Platform,
    KeyboardAvoidingView,
    ScrollView,
    ActivityIndicator,
} from "react-native";
import Toast from 'react-native-toast-message';

import DateTimePickerModal from "react-native-modal-datetime-picker";
import LinearGradient from "react-native-linear-gradient";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { COLORS } from "../constants/colors";
import { authService } from '../api/services';
import { storage } from '../api/utils/storage';

const { width } = Dimensions.get("window");

const RegisterScreen = () => {
    const navigation = useNavigation();
    const route = useRoute<RouteProp<AuthStackParamList, 'Register'>>();
    const insets = useSafeAreaInsets();

    // Get phone number from route params
    const phoneNumber = route.params?.phoneNumber;

    const [jerseyName, setJerseyName] = useState("");
    const [jerseyNumber, setJerseyNumber] = useState("");
    const [dob, setDob] = useState("");
    const [email, setEmail] = useState("");
    const [gender, setGender] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const [isPickerVisible, setPickerVisible] = useState(false);

    const options = ["Male", "Female", "Other"];

    const showPicker = () => setPickerVisible(true);
    const hidePicker = () => setPickerVisible(false);

    const handleConfirm = (date) => {
        const formatted = `${date
            .getDate()
            .toString()
            .padStart(2, "0")} / ${(date.getMonth() + 1)
                .toString()
                .padStart(2, "0")} / ${date.getFullYear()}`;

        setDob(formatted);
        hidePicker();
    };

    const handleSubmit = async () => {
        // Validate all fields
        if (!jerseyName || !jerseyNumber || !dob || !gender || !email) {
            Toast.show({
                type: 'error',
                text1: 'Missing Fields',
                text2: 'Please fill all required fields',
                position: 'top',
            });
            return;
        }

        // Validate phone number
        if (!phoneNumber) {
            Toast.show({
                type: 'error',
                text1: 'Error',
                text2: 'Phone number is missing',
                position: 'top',
            });
            return;
        }

        try {
            setIsLoading(true);

            // Call register API
            const response = await authService.register({
                phone: "+91" + phoneNumber,
                jerseyName,
                jerseyNumber,
                email,
                gender,
                dob,
            });

            if (response.success) {
                // Save token and user data if provided
                if (response.token) {
                    await storage.saveToken(response.token);
                    console.log('JWT token saved');
                }

                if (response.user) {
                    await storage.saveUserData(response.user);
                    console.log('User data saved:', response.user);
                }

                // Show success toast
                Toast.show({
                    type: 'success',
                    text1: 'Success',
                    text2: 'Registration completed successfully',
                    position: 'top',
                });

                // Navigate to main app
                // @ts-ignore
                navigation.reset({
                    index: 0,
                    routes: [{ name: "MainTabs" }],
                });
            } else {
                // Show error if API returns success: false
                Toast.show({
                    type: 'error',
                    text1: 'Registration Failed',
                    text2: response.message || 'Failed to register',
                    position: 'top',
                });
            }
        } catch (error: any) {
            console.error('Register error:', error);

            // Extract error message
            let errorMessage = 'Failed to register. Please try again.';
            if (error.response?.data?.message) {
                errorMessage = error.response.data.message;
            } else if (error.message) {
                errorMessage = error.message;
            }

            Toast.show({
                type: 'error',
                text1: 'Error',
                text2: errorMessage,
                position: 'top',
            });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

            {/* Background */}
            <LinearGradient
                colors={["#1e293b", "#0f172a", "#020617"]}
                style={styles.background}
            />

            <KeyboardAvoidingView
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                style={[styles.contentContainer, { paddingTop: insets.top + 20 }]}
            >
                <ScrollView
                    contentContainerStyle={styles.scrollContent}
                    showsVerticalScrollIndicator={false}
                >
                    {/* Header */}
                    <View style={styles.header}>
                        <Text style={styles.logoText}>ONTHEFIELD</Text>
                        <Text style={styles.subLogoText}>Premium Sports Access</Text>
                    </View>

                    {/* Card */}
                    <View style={styles.card}>
                        <Text style={styles.cardTitle}>Create Your Player ID</Text>
                        <Text style={styles.cardSubtitle}>
                            Lock in your OnTheField identity to unlock elite access.
                        </Text>

                        {/* Jersey Name */}
                        <Text style={styles.inputLabel}>JERSEY NAME</Text>
                        <View style={styles.inputContainer}>
                            <TextInput
                                style={styles.input}
                                placeholder="Your name on the back"
                                placeholderTextColor={COLORS.text.secondary}
                                value={jerseyName}
                                onChangeText={setJerseyName}
                            />
                        </View>

                        {/* Row */}
                        <View style={styles.row}>
                            {/* Jersey Number */}
                            <View style={[styles.column, { flex: 0.4, marginRight: 16 }]}>
                                <Text style={styles.inputLabel}>JERSEY NUMBER</Text>
                                <View style={styles.inputContainer}>
                                    <TextInput
                                        style={styles.input}
                                        placeholder="10"
                                        placeholderTextColor={COLORS.text.secondary}
                                        keyboardType="number-pad"
                                        value={jerseyNumber}
                                        onChangeText={setJerseyNumber}
                                    />
                                </View>
                            </View>

                            {/* DOB */}
                            <View style={{ flex: 0.6 }}>
                                <Text style={styles.inputLabel}>DATE OF BIRTH</Text>

                                <TouchableOpacity onPress={showPicker}>
                                    <View style={styles.inputContainer}>
                                        <TextInput
                                            style={styles.input}
                                            placeholder="DD / MM / YYYY"
                                            placeholderTextColor={COLORS.text.secondary}
                                            value={dob}
                                            editable={false}
                                            pointerEvents="none"
                                        />

                                        <Text style={styles.inputIcon}>📅</Text>
                                    </View>
                                </TouchableOpacity>
                            </View>
                        </View>

                        {/* Date Picker */}
                        <DateTimePickerModal
                            isVisible={isPickerVisible}
                            mode="date"
                            onConfirm={handleConfirm}
                            onCancel={hidePicker}
                            maximumDate={new Date()}
                        />

                        {/* Gender */}
                        <Text style={styles.inputLabel}>GENDER</Text>

                        <View style={styles.genderContainer}>
                            {options.map((item) => {
                                const selected = gender === item;

                                return (
                                    <TouchableOpacity
                                        key={item}
                                        style={[
                                            styles.genderItem,
                                            selected && styles.genderItemSelected,
                                        ]}
                                        onPress={() => setGender(item)}
                                    >
                                        <View
                                            style={[
                                                styles.genderOuter,
                                                selected && styles.genderOuterSelected,
                                            ]}
                                        >
                                            {selected && <View style={styles.genderInner} />}
                                        </View>

                                        <Text
                                            style={[
                                                styles.genderText,
                                                selected && styles.genderTextSelected,
                                            ]}
                                        >
                                            {item}
                                        </Text>
                                    </TouchableOpacity>
                                );
                            })}
                        </View>

                        {/* Email */}
                        <Text style={styles.inputLabel}>EMAIL</Text>

                        <View style={styles.inputContainer}>
                            <TextInput
                                style={styles.input}
                                placeholder="you@clubelite.com"
                                placeholderTextColor={COLORS.text.secondary}
                                keyboardType="email-address"
                                autoCapitalize="none"
                                value={email}
                                onChangeText={setEmail}
                            />
                        </View>

                        <Text style={styles.disclaimerText}>
                            Used for match notifications, security alerts, and pro insights.
                        </Text>

                        {/* Submit */}
                        <TouchableOpacity
                            style={[styles.primaryButton, isLoading && { opacity: 0.6 }]}
                            onPress={handleSubmit}
                            disabled={isLoading}
                        >
                            {isLoading ? (
                                <ActivityIndicator color={COLORS.white} />
                            ) : (
                                <Text style={styles.primaryButtonText}>
                                    Join OnTheField →
                                </Text>
                            )}
                        </TouchableOpacity>
                    </View>

                    {/* Footer */}
                    <View style={styles.footer}>
                        <Text style={styles.helpText}>
                            Need assistance?{" "}
                            <Text style={styles.linkText}>Contact Support</Text>
                        </Text>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </View>
    );
};

export default RegisterScreen;

/* ================= STYLES ================= */

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },

    background: {
        ...StyleSheet.absoluteFillObject,
    },

    contentContainer: {
        flex: 1,
    },

    scrollContent: {
        flexGrow: 1,
        justifyContent: "center",
        alignItems: "center",
        paddingBottom: 40,
    },

    header: {
        alignItems: "center",
        marginBottom: 30,
    },

    logoText: {
        fontSize: 32,
        fontWeight: "800",
        color: COLORS.text.primary,
        letterSpacing: 2,
        marginBottom: 8,
    },

    subLogoText: {
        fontSize: 14,
        color: COLORS.text.secondary,
        opacity: 0.8,
    },

    card: {
        width: width * 0.9,
        backgroundColor: "rgba(28,34,48,0.85)",
        borderRadius: 24,
        padding: 24,
        borderWidth: 1,
        borderColor: "rgba(255,255,255,0.1)",
    },

    cardTitle: {
        fontSize: 22,
        fontWeight: "600",
        color: COLORS.text.primary,
        textAlign: "center",
        marginBottom: 8,
    },

    cardSubtitle: {
        fontSize: 14,
        color: COLORS.text.secondary,
        textAlign: "center",
        marginBottom: 24,
    },

    inputLabel: {
        fontSize: 11,
        color: COLORS.text.link,
        fontWeight: "700",
        marginBottom: 8,
    },

    inputContainer: {
        backgroundColor: COLORS.inputBackground,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: COLORS.border,
        height: 56,
        marginBottom: 16,
        paddingHorizontal: 16,
        flexDirection: "row",
        alignItems: "center",
    },

    input: {
        flex: 1,
        color: COLORS.text.primary,
        fontSize: 15,
    },

    inputIcon: {
        fontSize: 18,
    },

    row: {
        flexDirection: "row",
        marginBottom: 8,
    },

    column: {
        flexDirection: "column",
    },

    disclaimerText: {
        fontSize: 12,
        color: COLORS.text.secondary,
        marginBottom: 24,
    },

    /* Gender */

    genderContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: 16,
    },

    genderItem: {
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: 12,
        paddingHorizontal: 14,
        borderRadius: 14,
        borderWidth: 1,
        borderColor: COLORS.border,
        backgroundColor: COLORS.inputBackground,
        minWidth: "30%",
        justifyContent: "center",
    },

    genderItemSelected: {
        borderColor: COLORS.primary,
        backgroundColor: "rgba(59,130,246,0.15)",
    },

    genderOuter: {
        width: 18,
        height: 18,
        borderRadius: 9,
        borderWidth: 2,
        borderColor: COLORS.text.secondary,
        alignItems: "center",
        justifyContent: "center",
        marginRight: 8,
    },

    genderOuterSelected: {
        borderColor: COLORS.primary,
    },

    genderInner: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: COLORS.primary,
    },

    genderText: {
        fontSize: 14,
        color: COLORS.text.secondary,
    },

    genderTextSelected: {
        color: COLORS.primary,
        fontWeight: "700",
    },

    /* Button */

    primaryButton: {
        backgroundColor: COLORS.primary,
        borderRadius: 16,
        height: 56,
        justifyContent: "center",
        alignItems: "center",
    },

    primaryButtonText: {
        color: COLORS.white,
        fontSize: 16,
        fontWeight: "700",
    },

    footer: {
        marginTop: 20,
        alignItems: "center",
    },

    helpText: {
        color: COLORS.text.secondary,
    },

    linkText: {
        color: COLORS.text.link,
        fontWeight: "600",
    },
});
