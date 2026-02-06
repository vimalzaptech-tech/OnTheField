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
    Platform,
    Image,
    Alert,
    ActivityIndicator
} from 'react-native';
import { launchImageLibrary } from 'react-native-image-picker';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Svg, Path, Circle } from 'react-native-svg';
import { COLORS } from '../constants/colors';
import { supabase } from '../supabase';
import { teamsService } from '../api/services';

const { width } = Dimensions.get('window');

const CreateTeamScreen = () => {
    const insets = useSafeAreaInsets();
    const navigation = useNavigation();

    const [teamName, setTeamName] = useState('');
    const [city, setCity] = useState('');
    const [teamLogo, setTeamLogo] = useState<string | null>(null);
    const [teamLogoFileName, setTeamLogoFileName] = useState<string | null>(null);
    const [isSelfCaptain, setIsSelfCaptain] = useState(false);
    const [isUploading, setIsUploading] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const getPublicUrl = (fileName: string) => {
        const { data } = supabase.storage
            .from('uploads')
            .getPublicUrl(fileName);
        console.log(data.publicUrl);

        return data.publicUrl;
    };

    const uploadImage = async (image: { uri: string }) => {
        try {
            setIsUploading(true);

            console.log('Uploading:', image.uri);

            // Convert file to ArrayBuffer
            const response = await fetch(image.uri);
            const arrayBuffer = await response.arrayBuffer();

            console.log('File size:', arrayBuffer.byteLength);

            if (!arrayBuffer || arrayBuffer.byteLength === 0) {
                throw new Error('Empty file buffer');
            }

            const fileName = `team-logos/${Date.now()}.jpg`;

            const { data, error } = await supabase.storage
                .from('uploads')
                .upload(fileName, arrayBuffer, {
                    contentType: 'image/jpeg',
                    upsert: true,
                });

            if (error) throw error;

            console.log('Uploaded:', data);

            const url = getPublicUrl(fileName);

            setTeamLogoFileName(fileName);

            return { fileName, url };

        } catch (err: any) {
            console.error('Upload error:', err.message || err);

            Alert.alert(
                'Upload Error',
                err.message || 'Failed to upload image'
            );

            throw err;

        } finally {
            setIsUploading(false);
        }
    };

    const handleLogoUpload = () => {
        const options = {
            mediaType: 'photo' as const,
            maxWidth: 500,
            maxHeight: 500,
            quality: 0.8 as 0.8,
        };

        launchImageLibrary(options, async (response) => {
            if (response.didCancel) {
                console.log('User cancelled image picker');
            } else if (response.errorCode) {
                Alert.alert('Error', response.errorMessage || 'Failed to pick image');
            } else if (response.assets && response.assets.length > 0) {
                const selectedImage = response.assets[0];
                if (selectedImage.uri) {
                    // Set local URI immediately for preview
                    setTeamLogo(selectedImage.uri);

                    // Upload in background
                    try {
                        await uploadImage(selectedImage);
                    } catch (error) {
                        // Reset if upload fails
                        setTeamLogo(null);
                    }
                }
            }
        });
    };

    const handleSubmit = async () => {
        // Validation
        if (!teamName.trim()) {
            Alert.alert('Validation Error', 'Please enter a team name');
            return;
        }

        if (!city.trim()) {
            Alert.alert('Validation Error', 'Please enter a city');
            return;
        }

        // Wait for image upload to complete if in progress
        if (isUploading) {
            Alert.alert('Please Wait', 'Image is still uploading. Please wait a moment.');
            return;
        }

        try {
            setIsSubmitting(true);

            // Get the public URL for the image if uploaded
            let imageUrl: string | undefined;
            if (teamLogoFileName) {
                imageUrl = getPublicUrl(teamLogoFileName);
            }

            // Prepare team data for API
            const teamData = {
                name: teamName.trim(),
                city: city.trim(),
                imageUrl,
            };

            console.log('Creating team via API:', teamData);

            // Call the API to create the team
            const createdTeam = await teamsService.createTeam(teamData);

            console.log('Team created successfully:', createdTeam);

            // Show success message
            Alert.alert(
                'Success',
                'Team created successfully!',
                [
                    {
                        text: 'OK',
                        onPress: () => {
                            // Navigate to Team screen with the created team data
                            navigation.navigate('Team' as never, {
                                teamName: createdTeam.name,
                                teamId: createdTeam.id,
                            } as never);
                        },
                    },
                ]
            );

        } catch (error: any) {
            console.error('Submit error:', error);

            // Extract error message from different error structures
            let errorMessage = 'Failed to create team. Please try again.';

            if (error.response?.data?.message) {
                errorMessage = error.response.data.message;
            } else if (error.message) {
                errorMessage = error.message;
            }

            Alert.alert('Error', errorMessage);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <View style={[styles.container, { paddingTop: insets.top }]}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity
                    onPress={() => navigation.goBack()}
                    style={styles.backButton}
                >
                    <Text style={styles.backText}>←</Text>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Create Team</Text>
                <View style={{ width: 40 }} />
            </View>

            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.keyboardAvoid}
            >
                <ScrollView
                    contentContainerStyle={styles.scrollContent}
                    keyboardShouldPersistTaps="handled"
                >
                    {/* Team Logo Placeholder */}
                    <TouchableOpacity
                        onPress={handleLogoUpload}
                        style={styles.logoSection}
                        disabled={isUploading}
                    >
                        {isUploading ? (
                            <View style={styles.logoPlaceholder}>
                                <ActivityIndicator size="large" color={COLORS.primary} />
                            </View>
                        ) : teamLogo ? (
                            <Image source={{ uri: teamLogo }} style={styles.logoImage} />
                        ) : (
                            <View style={styles.logoPlaceholder}>
                                <Text style={styles.logoText}>+</Text>
                                <Text style={styles.logoSubText}>Logo</Text>
                            </View>
                        )}
                    </TouchableOpacity>

                    {/* Team Name */}
                    <Text style={styles.label}>TEAM NAME *</Text>
                    <View style={styles.inputContainer}>
                        <TextInput
                            style={styles.input}
                            value={teamName}
                            onChangeText={setTeamName}
                            placeholder="Enter team name"
                            placeholderTextColor={COLORS.text.secondary}
                        />
                    </View>

                    {/* City */}
                    <Text style={styles.label}>CITY *</Text>
                    <View style={styles.inputContainer}>
                        <TextInput
                            style={styles.input}
                            value={city}
                            onChangeText={setCity}
                            placeholder="Enter city"
                            placeholderTextColor={COLORS.text.secondary}
                        />
                    </View>




                    {/* Add Team Button */}
                    <TouchableOpacity
                        style={[
                            styles.submitButton,
                            (isSubmitting || isUploading) && { opacity: 0.6 }
                        ]}
                        onPress={handleSubmit}
                        disabled={isSubmitting || isUploading}
                    >
                        {isSubmitting ? (
                            <ActivityIndicator color={COLORS.white} />
                        ) : (
                            <Text style={styles.submitButtonText}>Add Team</Text>
                        )}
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
    logoImage: {
        width: 100,
        height: 100,
        borderRadius: 50,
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