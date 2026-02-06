import axios, { AxiosInstance, AxiosError, InternalAxiosRequestConfig, AxiosResponse } from 'axios';
import { API_CONFIG } from './config';
import { storage } from './utils/storage';

/**
 * Axios client instance with base configuration
 */
const apiClient: AxiosInstance = axios.create({
    baseURL: API_CONFIG.BASE_URL,
    timeout: API_CONFIG.TIMEOUT,
    headers: {
        'Content-Type': 'application/json',
    },
});

/**
 * Request Interceptor
 * Add auth token and log requests
 */
apiClient.interceptors.request.use(
    async (config: InternalAxiosRequestConfig) => {
        // Log request for debugging
        console.log(`[API Request] ${config.method?.toUpperCase()} ${config.url}`);

        // Add auth token to all requests
        const token = await storage.getToken();
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error: AxiosError) => {
        console.error('[API Request Error]', error);
        return Promise.reject(error);
    }
);

/**
 * Response Interceptor
 * Handle responses and errors globally
 */
apiClient.interceptors.response.use(
    (response: AxiosResponse) => {
        // Log successful response
        console.log(`[API Response] ${response.config.url}`, response.status);
        return response;
    },
    (error: AxiosError) => {
        // Log error response
        if (error.response) {
            console.error(
                `[API Error] ${error.config?.url}`,
                error.response.status,
                error.response.data
            );
        } else if (error.request) {
            console.error('[API Error] No response received', error.message);
        } else {
            console.error('[API Error]', error.message);
        }

        // Handle specific error cases
        if (error.response?.status === 401) {
            // TODO: Handle unauthorized (redirect to login)
            console.log('Unauthorized - redirect to login');
        }

        return Promise.reject(error);
    }
);

export default apiClient;
