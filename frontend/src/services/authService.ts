import apiClient from './api';
import axios from 'axios';

interface LoginResponse {
  token: string;
}

export const login = async (password: string): Promise<LoginResponse> => {
  try {
    const response = await apiClient.post<LoginResponse>('/api/login', { password });
    return response.data;
  } catch (error: any) {
    if (error.response && error.response.data && error.response.data.detail) {
      throw new Error(error.response.data.detail);
    } else {
      throw new Error('An unexpected error occurred during login.');
    }
  }
};

interface VerifyResponse {
  message: string;
}

export const verifyToken = async (token: string): Promise<boolean> => {
  if (!token) return false;

  try {
    await apiClient.get<VerifyResponse>('/api/verify-token');
    return true; 
  } catch (error: any) {
    console.error('Token verification failed:', error);
    if (axios.isAxiosError(error) && error.response) {
        if (error.response.status === 401) {
            console.log('Token is invalid or expired (verified via /verify-token).');
        } else {
            console.log(`Token verification failed with status: ${error.response.status}`);
        }
    } else {
        console.log('An unexpected error occurred during token verification.');
    }
    return false;
  }
};
