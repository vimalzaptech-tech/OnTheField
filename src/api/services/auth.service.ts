import apiClient from '../client';
import { ENDPOINTS } from '../config';

/**
 * Auth data types
 */
export interface SendOtpRequest {
    phone: string;
}

export interface SendOtpResponse {
    success: boolean;
    message?: string;
}

export interface VerifyOtpRequest {
    phone: string;
    otp: string;
}

export interface VerifyOtpResponse {
    success: boolean;
    isRegistered: boolean;
    token?: string;
    user?: {
        id: string;
        phone: string;
        name?: string;
        email?: string;
    };
    message?: string;
}

export interface RegisterRequest {
    phone: string;
    jerseyName: string;
    jerseyNumber: string;
    email: string;
    gender: string;
    dob: string;
}

export interface RegisterResponse {
    success: boolean;
    token?: string;
    user?: {
        id: string;
        phone: string;
        jerseyName: string;
        jerseyNumber: string;
        email: string;
        gender: string;
        dob: string;
    };
    message?: string;
}

/**
 * Auth Service
 * Handles all authentication-related API requests
 */
export const authService = {
    /**
     * Send OTP to phone number
     */
    async sendOtp(phone: string): Promise<SendOtpResponse> {
        const response = await apiClient.post<SendOtpResponse>(
            ENDPOINTS.SEND_OTP,
            { phone }
        );
        return response.data;
    },

    /**
     * Verify OTP
     */
    async verifyOtp(phone: string, code: string): Promise<VerifyOtpResponse> {
        const response = await apiClient.post<VerifyOtpResponse>(
            ENDPOINTS.VERIFY_OTP,
            { phone, code }
        );
        return response.data;
    },

    /**
     * Register user
     */
    async register(data: RegisterRequest): Promise<RegisterResponse> {
        const response = await apiClient.post<RegisterResponse>(
            ENDPOINTS.REGISTER,
            data
        );
        return response.data;
    },
};
