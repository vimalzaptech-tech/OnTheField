import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList, Image } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Svg, Path, Circle } from 'react-native-svg';
import { COLORS } from '../constants/colors';

const TeamScreen = () => {
    const insets = useSafeAreaInsets();
    const navigation = useNavigation();
    const route = useRoute();
    // @ts-ignore
    const { teamName } = route.params || { teamName: 'Team Name' };

    const [players, setPlayers] = useState([
        { id: '1', name: 'You', role: 'Creator', isCaptain: true },
    ]);

    const handleBack = () => {
        // Navigate back to Teams tab essentially
        // @ts-ignore
        navigation.navigate('MainTabs', { screen: 'Teams' });
    };

    const renderPlayerItem = ({ item }: any) => (
        <View style={styles.playerCard}>
            {/* Avatar */}
            <View style={styles.avatarPlaceholder}>
                <Text style={styles.avatarText}>
                    {item.name.charAt(0)}
                </Text>
            </View>

            {/* Info */}
            <View style={styles.playerInfo}>
                <Text style={styles.playerName}>{item.name}</Text>
                <Text style={styles.playerRole}>{item.role}</Text>
            </View>

            {/* Badges */}
            <View style={styles.badgeContainer}>


                {item.isAdmin && (
                    <View style={styles.adminBadge}>
                        <Text style={styles.adminText}>ADMIN</Text>
                    </View>
                )}
            </View>
        </View>

    );

    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={[styles.header, { paddingTop: insets.top + 10 }]}>
                <TouchableOpacity onPress={handleBack} style={styles.backButton}>
                    <Text style={styles.backText}>←</Text>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>{teamName}</Text>
                <TouchableOpacity style={styles.editButton}>
                    <Text style={styles.editText}>Edit</Text>
                </TouchableOpacity>
            </View>

            {/* Content */}
            <View style={styles.content}>
                <Text style={styles.sectionTitle}>Team Members</Text>
                <FlatList
                    data={players}
                    renderItem={renderPlayerItem}
                    keyExtractor={item => item.id}
                    contentContainerStyle={styles.listContent}
                />
            </View>

            {/* Bottom Button */}
            <View style={[styles.footer, { paddingBottom: insets.bottom + 20 }]}>
                <TouchableOpacity
                    style={styles.addButton}
                    // @ts-ignore
                    onPress={() => navigation.navigate('AddPlayersToTeam', { teamName })}
                >
                    <Text style={styles.addButtonText}>Add Player</Text>
                </TouchableOpacity>
            </View>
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
    editButton: {
        padding: 8,
    },
    editText: {
        fontSize: 14,
        color: COLORS.text.link,
        fontWeight: '600',
    },
    content: {
        flex: 1,
        padding: 20,
    },
    sectionTitle: {
        fontSize: 16,
        color: COLORS.text.secondary,
        fontWeight: '600',
        marginBottom: 16,
    },
    listContent: {
        paddingBottom: 100,
    },
    playerCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.surface,
        padding: 16,
        borderRadius: 12,
        marginBottom: 12,
    },
    /* Badges */

    badgeContainer: {
        flexDirection: "row",
        alignItems: "center",
        gap: 6, // if RN < 0.71, replace with marginRight
    },

    /* Captain */

    captainBadge: {
        backgroundColor: "#F59E0B", // amber/gold
        width: 26,
        height: 26,
        borderRadius: 13,
        justifyContent: "center",
        alignItems: "center",
    },

    captainText: {
        color: "#fff",
        fontWeight: "700",
        fontSize: 13,
    },

    /* Admin */

    adminBadge: {
        backgroundColor: "#2563EB", // royal blue
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 10,
    },

    adminText: {
        color: "#fff",
        fontSize: 10,
        fontWeight: "700",
        letterSpacing: 0.5,
    },

    avatarPlaceholder: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: COLORS.surfaceHighlight,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    avatarText: {
        fontSize: 18,
        fontWeight: '700',
        color: COLORS.text.primary,
    },
    playerInfo: {
        flex: 1,
    },
    playerName: {
        fontSize: 16,
        fontWeight: '700',
        color: COLORS.text.primary,
    },
    playerRole: {
        fontSize: 12,
        color: COLORS.text.secondary,
        marginTop: 2,
    },
    captainBadge: {
        width: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: COLORS.primary,
        justifyContent: 'center',
        alignItems: 'center',
    },
    captainText: {
        fontSize: 12,
        fontWeight: 'bold',
        color: COLORS.white,
    },
    footer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: COLORS.surface,
        paddingTop: 20,
        paddingHorizontal: 20,
        borderTopWidth: 1,
        borderTopColor: COLORS.border,
    },
    addButton: {
        backgroundColor: COLORS.primary,
        height: 56,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
    },
    addButtonText: {
        color: COLORS.white,
        fontSize: 16,
        fontWeight: '700',
    }
});

export default TeamScreen;
