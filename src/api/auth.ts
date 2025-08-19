import axios from 'axios';
import type { LoginData, SignupData, ApiResponse, User } from '../types';
import { API_CONFIG, API_ENDPOINTS } from '../config/api';

// Create axios instance with default config
export const apiClient = axios.create({
  baseURL: API_CONFIG.BASE_URL,
  timeout: API_CONFIG.TIMEOUT,
  headers: API_CONFIG.HEADERS,
});

// Login API call
export const loginUser = async (data: LoginData): Promise<ApiResponse<User>> => {
  try {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Mock response - in real app this would be actual API call
    const response = await apiClient.post('/users', {
      email: data.email,
      userType: data.userType,
    });

    // Mock successful login response
    return {
      success: true,
      data: {
        id: '1',
        email: data.email,
        firstName: 'John',
        lastName: 'Doe',
        userType: data.userType,
      },
      message: 'Login successful!',
    };
  } catch (error) {
    console.error('Login error:', error);
    return {
      success: false,
      message: 'Invalid credentials. Please try again.',
    };
  }
};

// Signup API call
export const signupUser = async (data: SignupData): Promise<ApiResponse<User>> => {
  try {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Mock response - in real app this would be actual API call
    const response = await apiClient.post('/users', {
      name: `${data.firstName} ${data.lastName}`,
      email: data.email,
      userType: data.userType,
    });

    // Mock successful signup response
    return {
      success: true,
      data: {
        id: response.data.id || '1',
        email: data.email,
        firstName: data.firstName,
        lastName: data.lastName,
        userType: data.userType,
      },
      message: 'Account created successfully!',
    };
  } catch (error) {
    console.error('Signup error:', error);
    return {
      success: false,
      message: 'Email already exists. Please use a different email.',
    };
  }
};