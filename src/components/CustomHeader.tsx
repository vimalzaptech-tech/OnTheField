import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, StatusBar, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { COLORS } from '../constants/colors';

const CustomHeader = ({ route, options }: any) => {
    const insets = useSafeAreaInsets();
    const navigation = useNavigation();
    const routeName = route.name;

    const handleLogout = () => {
        // @ts-ignore
        navigation.reset({
            index: 0,
            routes: [{ name: 'AuthStack' }],
        });
    };

    const renderRightContent = () => {
        switch (routeName) {
            case 'Match':
                return (
                    <TouchableOpacity style={styles.actionButton}>
                        <Text style={styles.actionButtonText}>Start</Text>
                    </TouchableOpacity>
                );
            case 'Teams':
                return (
                    <TouchableOpacity
                        style={styles.actionButton}
                        // @ts-ignore
                        onPress={() => navigation.navigate('CreateTeam')}
                    >
                        <Text style={styles.actionButtonText}>Create</Text>
                    </TouchableOpacity>
                );
            case 'Funplay':
                return (
                    <View style={styles.coinContainer}>
                        <Text style={styles.coinText}>🪙 1K</Text>
                    </View>
                );
            case 'Profile':
                return (
                    <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
                        <Text style={styles.logoutText}>Logout</Text>
                    </TouchableOpacity>
                );
            case 'Ranking':
            default:
                return null;
        }
    };

    return (
        <View style={[styles.container, { paddingTop: insets.top + (Platform.OS === 'android' ? 10 : 0) }]}>
            <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

            <View style={styles.content}>
                {/* Left Side: App Name */}
                <Text style={styles.logoText}>OTF</Text>

                {/* Right Side: Dynamic Actions */}
                <View style={styles.rightContainer}>
                    {renderRightContent()}
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: COLORS.background, // Match screen background or surface
        borderBottomWidth: 1,
        borderBottomColor: COLORS.border,
        paddingBottom: 12,
        paddingHorizontal: 20,
    },
    content: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        height: 40,
    },
    logoText: {
        fontSize: 18,
        fontWeight: '800',
        color: COLORS.text.primary,
        letterSpacing: 1,
    },
    rightContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    actionButton: {
        backgroundColor: COLORS.primary,
        paddingHorizontal: 16,
        paddingVertical: 6,
        borderRadius: 5,
    },
    actionButtonText: {
        color: COLORS.white,
        fontSize: 12,
        fontWeight: '700',
    },
    coinContainer: {
        backgroundColor: COLORS.surfaceHighlight,
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: '#FFD700', // Gold border
    },
    coinText: {
        color: '#FFD700',
        fontSize: 13,
        fontWeight: '700',
    },
    logoutButton: {
        paddingHorizontal: 8,
    },
    logoutText: {
        color: COLORS.error, // Red for logout
        fontSize: 14,
        fontWeight: '600',
    }
});

export default CustomHeader;
