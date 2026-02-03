import React, { useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
} from "react-native";

import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation, useRoute } from "@react-navigation/native";
import { COLORS } from "../constants/colors";

/* ================= TYPES ================= */

interface PlayerInput {
    id: string;
    phone: string;
    name: string;
    isAdmin: boolean;
}

/* ================= SCREEN ================= */

const AddPlayersToTeamScreen = () => {
    const insets = useSafeAreaInsets();
    const navigation = useNavigation();
    const route = useRoute();

    // @ts-ignore
    const { teamName } = route.params || { teamName: "Team" };

    /* ================= STATE ================= */

    const [inputs, setInputs] = useState<PlayerInput[]>([
        {
            id: Date.now().toString(),
            phone: "",
            name: "",
            isAdmin: false,
        },
    ]);

    /* ================= ACTIONS ================= */

    const addInput = () => {
        setInputs([
            ...inputs,
            {
                id: Date.now().toString(),
                phone: "",
                name: "",
                isAdmin: false,
            },
        ]);
    };

    const removeInput = (id: string) => {
        if (inputs.length > 1) {
            setInputs(inputs.filter((input) => input.id !== id));
        }
    };

    const updateInput = (
        id: string,
        field: keyof PlayerInput,
        value: string
    ) => {
        setInputs(
            inputs.map((input) =>
                input.id === id ? { ...input, [field]: value } : input
            )
        );
    };

    const toggleAdmin = (id: string) => {
        setInputs(
            inputs.map((input) =>
                input.id === id
                    ? { ...input, isAdmin: !input.isAdmin }
                    : input
            )
        );
    };

    const handleDone = () => {
        console.log("Players:", inputs);
        navigation.goBack();
    };

    /* ================= UI ================= */

    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={[styles.header, { paddingTop: insets.top + 10 }]}>
                <TouchableOpacity
                    onPress={() => navigation.goBack()}
                    style={styles.backButton}
                >
                    <Text style={styles.backText}>←</Text>
                </TouchableOpacity>

                <Text style={styles.headerTitle}>
                    Add Players to {teamName}
                </Text>

                <View style={{ width: 40 }} />
            </View>

            <KeyboardAvoidingView
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                style={styles.keyboardAvoid}
            >
                <ScrollView contentContainerStyle={styles.scrollContent}>
                    {inputs.map((input, index) => (
                        <View key={input.id} style={styles.card}>
                            {/* Card Header */}
                            <View style={styles.cardHeader}>
                                <Text style={styles.cardTitle}>
                                    Player {index + 1}
                                </Text>

                                <View style={styles.headerRight}>
                                    {/* Admin Checkbox */}
                                    <TouchableOpacity
                                        style={styles.adminCheck}
                                        onPress={() => toggleAdmin(input.id)}
                                        activeOpacity={0.7}
                                    >
                                        <View
                                            style={[
                                                styles.checkbox,
                                                input.isAdmin && styles.checkboxChecked,
                                            ]}
                                        >
                                            {input.isAdmin && (
                                                <Text style={styles.checkMark}>✓</Text>
                                            )}
                                        </View>

                                        <Text style={styles.adminLabel}>Admin</Text>
                                    </TouchableOpacity>

                                    {/* Remove */}
                                    {inputs.length > 1 && (
                                        <TouchableOpacity
                                            onPress={() => removeInput(input.id)}
                                            style={styles.closeButton}
                                        >
                                            <Text style={styles.closeButtonText}>✕</Text>
                                        </TouchableOpacity>
                                    )}
                                </View>
                            </View>

                            {/* Phone */}
                            <View style={styles.inputContainer}>
                                <Text style={styles.prefix}>+91</Text>

                                <TextInput
                                    style={styles.input}
                                    placeholder="Add Phone Number"
                                    placeholderTextColor={COLORS.text.secondary}
                                    keyboardType="phone-pad"
                                    value={input.phone}
                                    onChangeText={(text) =>
                                        updateInput(input.id, "phone", text)
                                    }
                                />
                            </View>

                            {/* Name */}
                            <View style={styles.inputContainer}>
                                <TextInput
                                    style={styles.inputNoPrefix}
                                    placeholder="Player Name*"
                                    placeholderTextColor={COLORS.text.secondary}
                                    value={input.name}
                                    onChangeText={(text) =>
                                        updateInput(input.id, "name", text)
                                    }
                                />
                            </View>
                        </View>
                    ))}
                </ScrollView>

                {/* Footer */}
                <View style={[styles.footer, { paddingBottom: insets.bottom }]}>
                    <TouchableOpacity
                        style={styles.addMoreButton}
                        onPress={addInput}
                    >
                        <Text style={styles.addMoreText}>Add One More</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.doneButton}
                        onPress={handleDone}
                    >
                        <Text style={styles.doneText}>Done</Text>
                    </TouchableOpacity>
                </View>
            </KeyboardAvoidingView>
        </View>
    );
};

export default AddPlayersToTeamScreen;

/* ================= STYLES ================= */

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },

    /* Header */

    header: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: 20,
        paddingBottom: 20,
        backgroundColor: COLORS.surface,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.border,
    },

    backButton: {
        padding: 8,
    },

    backText: {
        fontSize: 24,
        color: COLORS.text.primary,
        fontWeight: "bold",
    },

    headerTitle: {
        fontSize: 16,
        fontWeight: "700",
        color: COLORS.text.primary,
        flex: 1,
        textAlign: "center",
    },

    keyboardAvoid: {
        flex: 1,
    },

    scrollContent: {
        padding: 20,
        paddingBottom: 120,
    },

    /* Card */

    card: {
        backgroundColor: COLORS.surface,
        borderRadius: 12,
        padding: 16,
        marginBottom: 16,
    },

    cardHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: 12,
        alignItems: "center",
    },

    cardTitle: {
        color: COLORS.text.secondary,
        fontSize: 12,
    },

    headerRight: {
        flexDirection: "row",
        alignItems: "center",
    },

    closeButton: {
        padding: 4,
    },

    closeButtonText: {
        color: COLORS.text.secondary,
        fontSize: 14,
    },

    /* Inputs */

    inputContainer: {
        flexDirection: "row",
        alignItems: "center",
        borderBottomWidth: 1,
        borderBottomColor: COLORS.border,
        marginBottom: 16,
        paddingVertical: 8,
    },

    prefix: {
        color: COLORS.text.primary,
        fontSize: 16,
        marginRight: 10,
        fontWeight: "600",
    },

    input: {
        flex: 1,
        color: COLORS.text.primary,
        fontSize: 16,
    },

    inputNoPrefix: {
        flex: 1,
        color: COLORS.text.primary,
        fontSize: 16,
    },

    /* Admin Checkbox */

    adminCheck: {
        flexDirection: "row",
        alignItems: "center",
        marginRight: 12,
    },

    checkbox: {
        width: 18,
        height: 18,
        borderRadius: 4,
        borderWidth: 1.5,
        borderColor: COLORS.text.secondary,
        justifyContent: "center",
        alignItems: "center",
        marginRight: 6,
    },

    checkboxChecked: {
        backgroundColor: COLORS.primary,
        borderColor: COLORS.primary,
    },

    checkMark: {
        color: COLORS.white,
        fontSize: 12,
        fontWeight: "700",
    },

    adminLabel: {
        color: COLORS.text.secondary,
        fontSize: 12,
        fontWeight: "500",
    },

    /* Footer */

    footer: {
        flexDirection: "row",
        backgroundColor: COLORS.surface,
    },

    addMoreButton: {
        flex: 1,
        backgroundColor: "#555",
        paddingVertical: 20,
        alignItems: "center",
        justifyContent: "center",
    },

    addMoreText: {
        color: COLORS.white,
        fontSize: 16,
        fontWeight: "600",
    },

    doneButton: {
        flex: 1,
        backgroundColor: COLORS.primary,
        paddingVertical: 20,
        alignItems: "center",
        justifyContent: "center",
    },

    doneText: {
        color: COLORS.white,
        fontSize: 16,
        fontWeight: "600",
    },
});
