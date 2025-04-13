import apiClient from './api';
import axios from 'axios'; // Import axios to use isAxiosError

// Define the expected response structure for login
interface LoginResponse {
  token: string;
}

export const login = async (password: string): Promise<LoginResponse> => {
  try {
    // Expect LoginResponse from the post request
    const response = await apiClient.post<LoginResponse>('/login', { password });
    return response.data; // Return the full response data { token: "..." }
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

// Updated verifyToken to use the header-based endpoint
export const verifyToken = async (token: string): Promise<boolean> => {
  if (!token) return false; // No token to verify

  try {
    // The interceptor in api.ts will add the Authorization header
    // We just need to make the request to the protected endpoint
    await apiClient.get<VerifyResponse>('/verify-token');
    return true; // Token is valid if the request succeeds (2xx status)
  } catch (error: any) {
    console.error('Token verification failed:', error);
    // Check if it's an Axios error with a response (like 401)
    if (axios.isAxiosError(error) && error.response) {
        // Specifically handle 401 Unauthorized
        if (error.response.status === 401) {
            console.log('Token is invalid or expired (verified via /verify-token).');
        } else {
            console.log(`Token verification failed with status: ${error.response.status}`);
        }
    } else {
        console.log('An unexpected error occurred during token verification.');
    }
    return false; // Token is invalid or another error occurred
  }
};
