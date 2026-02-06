import apiClient from '../client';
import { ENDPOINTS } from '../config';

/**
 * Team data types
 */
export interface TeamData {
    name: string;
    city: string;
    imageUrl?: string;
}

export interface Team extends TeamData {
    id: string;
    createdAt?: string;
    updatedAt?: string;
}

/**
 * User info in team response
 */
export interface TeamUser {
    _id: string;
    phoneNumber: string;
    jerseyName: string;
}

/**
 * Team with full details including user info
 */
export interface TeamWithDetails {
    _id: string;
    name: string;
    city: string;
    image?: string;
    createdBy: TeamUser;
    admin: TeamUser;
    memberCount: number;
    isAdmin: boolean;
    createdAt: string;
    updatedAt: string;
}

/**
 * Response from getUserTeams endpoint
 */
export interface GetUserTeamsResponse {
    success: boolean;
    count: number;
    teams: TeamWithDetails[];
}

/**
 * Teams Service
 * Handles all team-related API requests
 */
export const teamsService = {
    /**
     * Create a new team
     */
    async createTeam(teamData: TeamData): Promise<Team> {
        const response = await apiClient.post<Team>(ENDPOINTS.TEAMS, teamData);
        return response.data;
    },

    /**
     * Get all teams
     */
    async getTeams(): Promise<Team[]> {
        const response = await apiClient.get<Team[]>(ENDPOINTS.TEAMS);
        return response.data;
    },

    /**
     * Get teams for a specific user
     */
    async getUserTeams(userId: string): Promise<GetUserTeamsResponse> {
        const response = await apiClient.get<GetUserTeamsResponse>(ENDPOINTS.TEAMS_BY_USER(userId));
        return response.data;
    },

    /**
     * Get a single team by ID
     */
    async getTeamById(id: string): Promise<Team> {
        const response = await apiClient.get<Team>(ENDPOINTS.TEAM_BY_ID(id));
        return response.data;
    },

    /**
     * Update a team
     */
    async updateTeam(id: string, teamData: Partial<TeamData>): Promise<Team> {
        const response = await apiClient.put<Team>(ENDPOINTS.TEAM_BY_ID(id), teamData);
        return response.data;
    },

    /**
     * Delete a team
     */
    async deleteTeam(id: string): Promise<void> {
        await apiClient.delete(ENDPOINTS.TEAM_BY_ID(id));
    },
};
