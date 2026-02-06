import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { COLORS } from '../constants/colors';
import { TeamWithDetails } from '../api/services/teams.service';

interface TeamCardProps {
    team: TeamWithDetails;
    onPress?: () => void;
}

const TeamCard: React.FC<TeamCardProps> = ({ team, onPress }) => {
    return (
        <TouchableOpacity
            style={styles.card}
            onPress={onPress}
            activeOpacity={0.7}
        >
            {/* Team Image */}
            <View style={styles.imageContainer}>
                {team.image ? (
                    <Image
                        source={{ uri: team.image }}
                        style={styles.teamImage}
                        resizeMode="cover"
                    />
                ) : (
                    <View style={styles.placeholderImage}>
                        <Text style={styles.placeholderText}>
                            {team.name.charAt(0).toUpperCase()}
                        </Text>
                    </View>
                )}
            </View>

            {/* Team Info */}
            <View style={styles.infoContainer}>
                <View style={styles.headerRow}>
                    <Text style={styles.teamName} numberOfLines={1}>
                        {team.name}
                    </Text>
                    {team.isAdmin && (
                        <View style={styles.adminBadge}>
                            <Text style={styles.adminBadgeText}>Admin</Text>
                        </View>
                    )}
                </View>

                <Text style={styles.cityText}>
                    📍 {team.city}
                </Text>

                <View style={styles.footer}>
                    <View style={styles.memberCountContainer}>
                        <Text style={styles.memberCountIcon}>👥</Text>
                        <Text style={styles.memberCountText}>
                            {team.memberCount} {team.memberCount === 1 ? 'member' : 'members'}
                        </Text>
                    </View>

                    <Text style={styles.createdByText}>
                        By @{team.createdBy.jerseyName}
                    </Text>
                </View>
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: 'rgba(28, 34, 48, 0.85)',
        borderRadius: 16,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
        marginHorizontal: 16,
        marginVertical: 8,
        overflow: 'hidden',
        flexDirection: 'row',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
    imageContainer: {
        width: 100,
        height: 100,
        backgroundColor: 'rgba(76, 175, 80, 0.1)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    teamImage: {
        width: '100%',
        height: '100%',
    },
    placeholderImage: {
        width: '100%',
        height: '100%',
        backgroundColor: COLORS.primary,
        justifyContent: 'center',
        alignItems: 'center',
    },
    placeholderText: {
        fontSize: 36,
        fontWeight: 'bold',
        color: COLORS.white,
    },
    infoContainer: {
        flex: 1,
        padding: 12,
        justifyContent: 'space-between',
    },
    headerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 6,
    },
    teamName: {
        fontSize: 18,
        fontWeight: '700',
        color: COLORS.text.primary,
        flex: 1,
        marginRight: 8,
    },
    adminBadge: {
        backgroundColor: COLORS.primary,
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 8,
    },
    adminBadgeText: {
        fontSize: 10,
        fontWeight: '700',
        color: COLORS.white,
        textTransform: 'uppercase',
    },
    cityText: {
        fontSize: 14,
        color: COLORS.text.secondary,
        marginBottom: 8,
    },
    footer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    memberCountContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    memberCountIcon: {
        fontSize: 14,
        marginRight: 4,
    },
    memberCountText: {
        fontSize: 12,
        color: COLORS.text.secondary,
        fontWeight: '600',
    },
    createdByText: {
        fontSize: 11,
        color: COLORS.text.link,
        fontWeight: '500',
    },
});

export default TeamCard;
