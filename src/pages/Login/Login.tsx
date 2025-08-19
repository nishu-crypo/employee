import React from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { Mail, Lock, LogIn } from 'lucide-react';
import { InputField } from '../../components/login/InputField';
import { Button } from '../../components/login/Button';
import { UserTypeToggle } from '../../components/login/UserTypeToggle';
import { useAuth } from '../../hooks/useAuth';
import { loginSchema } from '../../schemas/validationSchemas';
import type { LoginData } from '../../types';

export const Login: React.FC = () => {
  const { login, isLoading } = useAuth();
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors }
  } = useForm<LoginData>({
    resolver: yupResolver(loginSchema),
    defaultValues: {
      userType: 'employee'
    }
  });

  const userType = watch('userType');

  const onSubmit = (data: LoginData) => {
    console.log('Form submitted with data:', data);
    login(data);
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 bg-blue-600 rounded-full flex items-center justify-center">
            <LogIn className="h-6 w-6 text-white" />
          </div>
          <h2 className="mt-6 text-3xl font-bold text-gray-900">
            Welcome back
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            Sign in to your account to continue
          </p>
        </div>

        <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
          <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
            <UserTypeToggle
              value={userType}
              onChange={(type) => setValue('userType', type)}
              error={errors.userType?.message}
            />

            <InputField
              label="Email Address"
              type="email"
              icon={Mail}
              error={errors.email?.message}
              {...register('email')}
            />

            <InputField
              label="Password"
              type="password"
              icon={Lock}
              error={errors.password?.message}
              {...register('password')}
            />

            <Button
              type="submit"
              variant="primary"
              size="lg"
              isLoading={isLoading}
              className="w-full"
            >
              Sign in
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Don't have an account?{' '}
              <Link 
                to="/signup" 
                className="font-medium text-blue-600 hover:text-blue-500 transition-colors"
              >
                Sign up here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};