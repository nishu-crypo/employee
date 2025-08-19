import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import type { LoginData, SignupData, User } from '../types';
import { loginUser, signupUser } from '../api/auth';

export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const login = async (data: LoginData) => {
    console.log('Login function called with:', data);
    setIsLoading(true);
    try {
      // For testing - bypass API and create mock user
      const mockUser: User = {
        id: '1',
        email: data.email,
        firstName: 'Test',
        lastName: 'User',
        userType: data.userType,
      };
      
      console.log('Mock user created:', mockUser);
      setUser(mockUser);
      toast.success('Welcome back!');
      
      // Redirect based on user type immediately
      console.log('Redirecting to:', data.userType === 'employer' ? '/employer/dashboard' : '/employee/dashboard');
      if (data.userType === 'employer') {
        navigate('/employer/dashboard');
      } else {
        navigate('/employee/dashboard');
      }
    } catch (error) {
      console.error('Login error:', error);
      toast.error('An unexpected error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  const signup = async (data: SignupData) => {
    setIsLoading(true);
    try {
      const result = await signupUser(data);
      
      if (result.success && result.data) {
        setUser(result.data);
        toast.success(result.message || 'Account created successfully!');
        setTimeout(() => {
          navigate('/login');
        }, 2000);
      } else {
        toast.error(result.message || 'Signup failed');
      }
    } catch (error) {
      toast.error('An unexpected error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    toast.success('Logged out successfully');
  };

  return {
    user,
    isLoading,
    login,
    signup,
    logout,
  };
};