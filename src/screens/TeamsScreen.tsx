import React, { useState, useEffect, useCallback } from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    ActivityIndicator,
    TouchableOpacity,
    RefreshControl,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { COLORS } from '../constants/colors';
import { teamsService, TeamWithDetails } from '../api/services/teams.service';
import { storage } from '../api/utils/storage';
import TeamCard from '../components/TeamCard';
import Toast from 'react-native-toast-message';

const TeamsScreen = () => {
    const navigation = useNavigation();
    const [teams, setTeams] = useState<TeamWithDetails[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isRefreshing, setIsRefreshing] = useState(false);
    const [userId, setUserId] = useState<string | null>(null);

    useEffect(() => {
        loadUserAndTeams();
    }, []);

    const loadUserAndTeams = async () => {
        try {
            // Get user data from storage
            const userData = await storage.getUserData();
            if (userData && userData._id) {
                console.log("asdasd", userData);

                setUserId(userData._id);
                await fetchTeams(userData._id);
            } else {
                setIsLoading(false);
                Toast.show({
                    type: 'error',
                    text1: 'Error',
                    text2: 'Unable to load user data',
                    position: 'top',
                });
            }
        } catch (error) {
            console.error('Error loading user data:', error);
            setIsLoading(false);
        }
    };

    const fetchTeams = async (userIdParam: string) => {
        try {
            setIsLoading(true);
            const response = await teamsService.getUserTeams(userIdParam);

            if (response.success) {
                setTeams(response.teams);
            } else {
                Toast.show({
                    type: 'error',
                    text1: 'Error',
                    text2: 'Failed to load teams',
                    position: 'top',
                });
            }
        } catch (error: any) {
            console.error('Error fetching teams:', error);
            let errorMessage = 'Failed to load teams';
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
            setIsRefreshing(false);
        }
    };

    const handleRefresh = useCallback(() => {
        if (userId) {
            setIsRefreshing(true);
            fetchTeams(userId);
        }
    }, [userId]);

    const handleTeamPress = (team: TeamWithDetails) => {
        // Navigate to team details screen
        // @ts-ignore
        navigation.navigate('Team', { teamName: team.name });
    };

    const handleCreateTeam = () => {
        // @ts-ignore
        navigation.navigate('CreateTeam');
    };

    const renderEmptyState = () => (
        <View style={styles.emptyContainer}>

            <Text style={styles.emptyTitle}>No Teams Yet</Text>
            <Text style={styles.emptyDescription}>
                Create your team and start playing!
            </Text>
            <TouchableOpacity
                style={styles.createButton}
                onPress={handleCreateTeam}
            >
                <Text style={styles.createButtonText}>+ Create Your Team</Text>
            </TouchableOpacity>
        </View>
    );

    const renderTeamCard = ({ item }: { item: TeamWithDetails }) => (
        <TeamCard
            team={item}
            onPress={() => handleTeamPress(item)}
        />
    );

    if (isLoading && !isRefreshing) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color={COLORS.primary} />
                <Text style={styles.loadingText}>Loading teams...</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            {/* Header */}
            {/* <View style={styles.header}>
                <View>
                    <Text style={styles.headerTitle}>My Teams</Text>
                    <Text style={styles.headerSubtitle}>
                        {teams.length} {teams.length === 1 ? 'team' : 'teams'}
                    </Text>
                </View>
                <TouchableOpacity
                    style={styles.addButton}
                    onPress={handleCreateTeam}
                >
                    <Text style={styles.addButtonText}>+ New</Text>
                </TouchableOpacity>
            </View> */}

            {/* Teams List */}
            <FlatList
                data={teams}
                renderItem={renderTeamCard}
                keyExtractor={(item) => item._id}
                contentContainerStyle={[
                    styles.listContent,
                    teams.length === 0 && styles.emptyListContent,
                ]}
                ListEmptyComponent={renderEmptyState}
                refreshControl={
                    <RefreshControl
                        refreshing={isRefreshing}
                        onRefresh={handleRefresh}
                        tintColor={COLORS.primary}
                        colors={[COLORS.primary]}
                    />
                }
                showsVerticalScrollIndicator={false}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    loadingContainer: {
        flex: 1,
        backgroundColor: COLORS.background,
        justifyContent: 'center',
        alignItems: 'center',
    },
    loadingText: {
        color: COLORS.text.secondary,
        fontSize: 16,
        marginTop: 16,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingTop: 60,
        paddingBottom: 16,
        backgroundColor: 'rgba(28, 34, 48, 0.85)',
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(255, 255, 255, 0.1)',
    },
    headerTitle: {
        fontSize: 28,
        fontWeight: '800',
        color: COLORS.text.primary,
        marginBottom: 4,
    },
    headerSubtitle: {
        fontSize: 14,
        color: COLORS.text.secondary,
        fontWeight: '500',
    },
    addButton: {
        backgroundColor: COLORS.primary,
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 12,
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        elevation: 3,
    },
    addButtonText: {
        color: COLORS.white,
        fontSize: 16,
        fontWeight: '700',
    },
    listContent: {
        paddingVertical: 16,
    },
    emptyListContent: {
        flexGrow: 1,
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 32,
    },
    emptyIcon: {
        fontSize: 80,
        marginBottom: 24,
    },
    emptyTitle: {
        fontSize: 24,
        fontWeight: '700',
        color: COLORS.text.primary,
        marginBottom: 12,
        textAlign: 'center',
    },
    emptyDescription: {
        fontSize: 16,
        color: COLORS.text.secondary,
        textAlign: 'center',
        marginBottom: 32,
        lineHeight: 24,
    },
    createButton: {
        backgroundColor: COLORS.primary,
        paddingHorizontal: 32,
        paddingVertical: 16,
        borderRadius: 16,
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 5,
    },
    createButtonText: {
        color: COLORS.white,
        fontSize: 18,
        fontWeight: '700',
    },
});

export default TeamsScreen;
