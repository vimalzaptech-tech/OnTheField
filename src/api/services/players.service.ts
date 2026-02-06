import apiClient from '../client';
import { ENDPOINTS } from '../config';

/**
 * Player data types
 */
export interface PlayerData {
    name: string;
    email?: string;
    phone?: string;
    position?: string;
    jerseyNumber?: number;
    teamId?: string;
}

export interface Player extends PlayerData {
    id: string;
    createdAt?: string;
    updatedAt?: string;
}

/**
 * Players Service
 * Handles all player-related API requests
 */
export const playersService = {
    /**
     * Create a new player
     */
    async createPlayer(playerData: PlayerData): Promise<Player> {
        const response = await apiClient.post<Player>(ENDPOINTS.PLAYERS, playerData);
        return response.data;
    },

    /**
     * Get all players
     */
    async getPlayers(): Promise<Player[]> {
        const response = await apiClient.get<Player[]>(ENDPOINTS.PLAYERS);
        return response.data;
    },

    /**
     * Get a single player by ID
     */
    async getPlayerById(id: string): Promise<Player> {
        const response = await apiClient.get<Player>(ENDPOINTS.PLAYER_BY_ID(id));
        return response.data;
    },

    /**
     * Get players by team ID
     */
    async getPlayersByTeam(teamId: string): Promise<Player[]> {
        const response = await apiClient.get<Player[]>(ENDPOINTS.TEAM_PLAYERS(teamId));
        return response.data;
    },

    /**
     * Update a player
     */
    async updatePlayer(id: string, playerData: Partial<PlayerData>): Promise<Player> {
        const response = await apiClient.put<Player>(ENDPOINTS.PLAYER_BY_ID(id), playerData);
        return response.data;
    },

    /**
     * Delete a player
     */
    async deletePlayer(id: string): Promise<void> {
        await apiClient.delete(ENDPOINTS.PLAYER_BY_ID(id));
    },
};
