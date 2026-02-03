import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    ScrollView,
    Dimensions,
    KeyboardAvoidingView,
    Platform
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Svg, Path, Circle } from 'react-native-svg';
import { COLORS } from '../constants/colors';

const { width } = Dimensions.get('window');

const CreateTeamScreen = () => {
    const insets = useSafeAreaInsets();
    const navigation = useNavigation();

    const [teamName, setTeamName] = useState('');
    const [city, setCity] = useState('');


    const handleSubmit = () => {
        // Handle submit logic
        console.log({ teamName, city, });
        // @ts-ignore
        navigation.navigate('Team', { teamName: teamName || 'My Team' });
    };

    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={[styles.header, { paddingTop: insets.top + 10 }]}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Text style={styles.backText}>←</Text>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Create Team</Text>
                <View style={{ width: 40 }} />
            </View>

            <KeyboardAvoidingView
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                style={styles.keyboardAvoid}
            >
                <ScrollView contentContainerStyle={styles.scrollContent}>

                    {/* Team Logo Placeholder */}
                    <View style={styles.logoSection}>
                        <View style={styles.logoPlaceholder}>
                            <Text style={styles.logoText}>+</Text>
                            <Text style={styles.logoSubText}>Logo</Text>
                        </View>
                    </View>

                    {/* Team Name */}
                    <Text style={styles.label}>TEAM NAME *</Text>
                    <View style={styles.inputContainer}>
                        <TextInput
                            style={styles.input}
                            placeholder="Ex. Thunder Strikers"
                            placeholderTextColor={COLORS.text.secondary}
                            value={teamName}
                            onChangeText={setTeamName}
                        />
                    </View>

                    {/* City */}
                    <Text style={styles.label}>CITY *</Text>
                    <View style={styles.inputContainer}>
                        <TextInput
                            style={styles.input}
                            placeholder="Ex. Mumbai"
                            placeholderTextColor={COLORS.text.secondary}
                            value={city}
                            onChangeText={setCity}
                        />
                    </View>

                    {/* Self Captain Checkbox */}


                    {/* Add Team Button */}
                    <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
                        <Text style={styles.submitButtonText}>Add Team</Text>
                    </TouchableOpacity>

                </ScrollView>
            </KeyboardAvoidingView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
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
        fontWeight: 'bold',
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: COLORS.text.primary,
    },
    keyboardAvoid: {
        flex: 1,
    },
    scrollContent: {
        padding: 24,
    },
    logoSection: {
        alignItems: 'center',
        marginBottom: 30,
    },
    logoPlaceholder: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: COLORS.inputBackground,
        borderWidth: 1,
        borderColor: COLORS.border,
        justifyContent: 'center',
        alignItems: 'center',
        borderStyle: 'dashed',
    },
    logoText: {
        fontSize: 32,
        color: COLORS.text.secondary,
        fontWeight: '300',
    },
    logoSubText: {
        fontSize: 12,
        color: COLORS.text.secondary,
        marginTop: 4,
    },
    label: {
        fontSize: 12,
        fontWeight: '700',
        color: COLORS.text.link,
        marginBottom: 8,
        marginTop: 8,
    },
    inputContainer: {
        backgroundColor: COLORS.inputBackground,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: COLORS.border,
        height: 50,
        marginBottom: 16,
        paddingHorizontal: 16,
        justifyContent: 'center',
    },
    input: {
        color: COLORS.text.primary,
        fontSize: 15,
    },
    checkboxContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 24,
        marginTop: 8,
    },
    checkbox: {
        width: 20,
        height: 20,
        borderRadius: 4,
        borderWidth: 2,
        borderColor: COLORS.text.secondary,
        marginRight: 10,
        justifyContent: 'center',
        alignItems: 'center',
    },
    checkboxChecked: {
        borderColor: COLORS.primary,
        backgroundColor: COLORS.primary,
    },
    checkmark: {
        color: COLORS.white,
        fontSize: 12,
        fontWeight: 'bold',
    },
    checkboxLabel: {
        color: COLORS.text.primary,
        fontSize: 14,
    },
    submitButton: {
        backgroundColor: COLORS.primary,
        height: 56,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 24,
        marginBottom: 40,
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 5,
    },
    submitButtonText: {
        color: COLORS.white,
        fontSize: 16,
        fontWeight: '700',
    }
});

export default CreateTeamScreen;
