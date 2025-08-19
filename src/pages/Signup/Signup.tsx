import React from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { Mail, Lock, User, UserPlus } from 'lucide-react';
import { InputField } from '../../components/login/InputField';
import { Button } from '../../components/login/Button';
import { UserTypeToggle } from '../../components/login/UserTypeToggle';
import { useAuth } from  '../../hooks/useAuth';
import { signupSchema } from '../../schemas/validationSchemas';
import type { SignupData } from '../../types';

export const Signup: React.FC = () => {
  const { signup, isLoading } = useAuth();
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors }
  } = useForm<SignupData>({
    resolver: yupResolver(signupSchema),
    defaultValues: {
      userType: 'employee'
    }
  });

  const userType = watch('userType');

  const onSubmit = (data: SignupData) => {
    signup(data);
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 bg-accent rounded-full flex items-center justify-center">
            <UserPlus className="h-6 w-6 text-white" />
          </div>
          <h2 className="mt-6 text-3xl font-bold text-gray-900">
            Create your account
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            Join us today and get started
          </p>
        </div>

        <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
          <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
            <UserTypeToggle
              value={userType}
              onChange={(type) => setValue('userType', type)}
              error={errors.userType?.message}
            />

            <div className="grid grid-cols-2 gap-4">
              <InputField
                label="First Name"
                type="text"
                icon={User}
                error={errors.firstName?.message}
                {...register('firstName')}
              />
              <InputField
                label="Last Name"
                type="text"
                icon={User}
                error={errors.lastName?.message}
                {...register('lastName')}
              />
            </div>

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

            <InputField
              label="Confirm Password"
              type="password"
              icon={Lock}
              error={errors.confirmPassword?.message}
              {...register('confirmPassword')}
            />

            <Button
              type="submit"
              variant="secondary"
              size="lg"
              isLoading={isLoading}
              className="w-full"
            >
              Create Account
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Already have an account?{' '}
              <Link 
                to="/login" 
                className="font-medium text-accent hover:text-accent/80 transition-colors"
              >
                Sign in here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};