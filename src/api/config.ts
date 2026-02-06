/**
 * API Configuration
 */

export const API_CONFIG = {
    BASE_URL: 'https://otfbackend.onrender.com',
    TIMEOUT: 30000, // 30 seconds
} as const;

export const ENDPOINTS = {
    // Teams
    TEAMS: '/api/teams',
    TEAM_BY_ID: (id: string) => `/teams/${id}`,
    TEAMS_BY_USER: (userId: string) => `/api/teams/user/${userId}`,
    TEAM_PLAYERS: (teamId: string) => `/api/teams/${teamId}/players`,

    // Players
    PLAYERS: '/players',
    PLAYER_BY_ID: (id: string) => `/players/${id}`,

    // Auth
    SEND_OTP: '/api/send-otp',
    VERIFY_OTP: '/api/verify-otp',
    REGISTER: '/api/register',
    AUTH_LOGIN: '/auth/login',
    AUTH_REGISTER: '/auth/register',
    AUTH_LOGOUT: '/auth/logout',
} as const;
