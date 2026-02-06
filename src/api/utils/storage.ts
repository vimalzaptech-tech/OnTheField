import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Storage keys
 */
const STORAGE_KEYS = {
    AUTH_TOKEN: '@auth_token',
    USER_DATA: '@user_data',
} as const;

/**
 * Storage utility functions
 */
export const storage = {
    /**
     * Save auth token
     */
    async saveToken(token: string): Promise<void> {
        await AsyncStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, token);
    },

    /**
     * Get auth token
     */
    async getToken(): Promise<string | null> {
        return await AsyncStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
    },

    /**
     * Save user data
     */
    async saveUserData(userData: any): Promise<void> {
        await AsyncStorage.setItem(STORAGE_KEYS.USER_DATA, JSON.stringify(userData));
    },

    /**
     * Get user data
     */
    async getUserData(): Promise<any | null> {
        const data = await AsyncStorage.getItem(STORAGE_KEYS.USER_DATA);
        return data ? JSON.parse(data) : null;
    },

    /**
     * Clear all auth data
     */
    async clearAuth(): Promise<void> {
        await AsyncStorage.multiRemove([
            STORAGE_KEYS.AUTH_TOKEN,
            STORAGE_KEYS.USER_DATA,
        ]);
    },
};
