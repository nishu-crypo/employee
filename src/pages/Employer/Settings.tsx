import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import toast from 'react-hot-toast';
import {
  User,
  Mail,
  Lock,
  Bell,
  Shield,
  LogOut,
  Save,
  Key
} from 'lucide-react';
import GlassCard from '../../components/Employer/GlassCard';

const accountSchema = yup.object({
  name: yup.string().required('Name is required'),
  email: yup.string().email('Invalid email').required('Email is required'),
  currentPassword: yup.string().optional(),
  newPassword: yup.string().min(8, 'Password must be at least 8 characters').optional(),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref('newPassword')], 'Passwords must match')
    .optional()
});

type AccountFormData = yup.InferType<typeof accountSchema>;

const Settings: React.FC = () => {
  const { register, handleSubmit, formState: { errors } } = useForm<AccountFormData>({
    resolver: yupResolver(accountSchema),
    defaultValues: {
      name: 'Alex Johnson',
      email: 'alex.johnson@techcorp.com',
      currentPassword: '',
      newPassword: '',
      confirmPassword: ''
    }
  });

  const [notifications, setNotifications] = useState({
    candidateApplications: true,
    interviewReminders: true,
    systemUpdates: false
  });

  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);

  const handleNotificationChange = (key: keyof typeof notifications, value: boolean) => {
    setNotifications(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleSaveAccount = (data: AccountFormData) => {
    toast.success('Account settings saved successfully!');
    console.log('Account settings saved:', data);
  };

  const handleSaveNotifications = () => {
    toast.success('Notification preferences saved!');
    console.log('Notification preferences saved:', notifications);
  };

  const handleSignOut = () => {
    toast.success('Signed out successfully!');
    console.log('Signing out...');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center mb-8 animate-fade-in">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Settings</h1>
        <p className="text-gray-600">Manage your account preferences and security settings</p>
      </div>

      {/* Account Settings */}
      <div className="animate-fade-in">
        <GlassCard className="p-6">
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-2 rounded-lg bg-indigo-100">
              <User className="w-5 h-5 text-indigo-600" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900">Account Settings</h2>
          </div>

          <form onSubmit={handleSubmit(handleSaveAccount)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                <input
                  type="text"
                  {...register('name')}
                  className={`w-full p-3 bg-white/50 border rounded-lg outline-none focus:ring-2 focus:ring-indigo-200/50 ${
                    errors.name ? 'border-red-300 focus:border-red-300' : 'border-white/30 focus:border-indigo-300'
                  }`}
                />
                {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                <input
                  type="email"
                  {...register('email')}
                  className={`w-full p-3 bg-white/50 border rounded-lg outline-none focus:ring-2 focus:ring-indigo-200/50 ${
                    errors.email ? 'border-red-300 focus:border-red-300' : 'border-white/30 focus:border-indigo-300'
                  }`}
                />
                {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
              </div>
            </div>

            <div className="border-t border-gray-200 pt-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Change Password</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Current Password</label>
                  <input
                    type="password"
                    {...register('currentPassword')}
                    className="w-full p-3 bg-white/50 border border-white/30 rounded-lg outline-none focus:border-indigo-300 focus:ring-2 focus:ring-indigo-200/50"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">New Password</label>
                    <input
                      type="password"
                      {...register('newPassword')}
                      className={`w-full p-3 bg-white/50 border rounded-lg outline-none focus:ring-2 focus:ring-indigo-200/50 ${
                        errors.newPassword ? 'border-red-300 focus:border-red-300' : 'border-white/30 focus:border-indigo-300'
                      }`}
                    />
                    {errors.newPassword && <p className="text-red-500 text-sm mt-1">{errors.newPassword.message}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Confirm New Password</label>
                    <input
                      type="password"
                      {...register('confirmPassword')}
                      className={`w-full p-3 bg-white/50 border rounded-lg outline-none focus:ring-2 focus:ring-indigo-200/50 ${
                        errors.confirmPassword ? 'border-red-300 focus:border-red-300' : 'border-white/30 focus:border-indigo-300'
                      }`}
                    />
                    {errors.confirmPassword && <p className="text-red-500 text-sm mt-1">{errors.confirmPassword.message}</p>}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                className="flex items-center space-x-2 px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
              >
                <Save className="w-4 h-4" />
                <span>Save Changes</span>
              </button>
            </div>
          </form>
        </GlassCard>
      </div>

      {/* Notification Preferences */}
      <div className="animate-fade-in">
        <GlassCard className="p-6">
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-2 rounded-lg bg-green-100">
              <Bell className="w-5 h-5 text-green-600" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900">Notification Preferences</h2>
          </div>

          <div className="space-y-4">
            {[
              {
                key: 'candidateApplications',
                title: 'Candidate Applications',
                description: 'Get notified when candidates apply to your job postings'
              },
              {
                key: 'interviewReminders',
                title: 'Interview Reminders',
                description: 'Receive reminders about upcoming interviews'
              },
              {
                key: 'systemUpdates',
                title: 'System Updates',
                description: 'Get notified about platform updates and new features'
              }
            ].map(pref => (
              <div key={pref.key} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <h3 className="font-medium text-gray-900">{pref.title}</h3>
                  <p className="text-sm text-gray-600">{pref.description}</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notifications[pref.key as keyof typeof notifications]}
                    onChange={e => handleNotificationChange(pref.key as keyof typeof notifications, e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 rounded-full peer-checked:bg-indigo-600 peer-focus:ring-4 peer-focus:ring-indigo-300 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:h-5 after:w-5 after:bg-white after:rounded-full after:border after:border-gray-300 after:transition-all peer-checked:after:translate-x-full"></div>
                </label>
              </div>
            ))}
          </div>

          <div className="flex justify-end mt-6">
            <button
              onClick={handleSaveNotifications}
              className="flex items-center space-x-2 px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              <Save className="w-4 h-4" />
              <span>Save Preferences</span>
            </button>
          </div>
        </GlassCard>
      </div>

      {/* Privacy & Security */}
      <div className="animate-fade-in">
        <GlassCard className="p-6">
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-2 rounded-lg bg-purple-100">
              <Shield className="w-5 h-5 text-purple-600" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900">Privacy & Security</h2>
          </div>

          <div className="space-y-6">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <Key className="w-5 h-5 text-gray-600" />
                <div>
                  <h3 className="font-medium text-gray-900">Two-Factor Authentication</h3>
                  <p className="text-sm text-gray-600">Add an extra layer of security to your account</p>
                </div>
              </div>
              <button
                onClick={() => setTwoFactorEnabled(!twoFactorEnabled)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  twoFactorEnabled
                    ? 'bg-green-100 text-green-800 hover:bg-green-200'
                    : 'bg-indigo-600 text-white hover:bg-indigo-700'
                }`}
              >
                {twoFactorEnabled ? 'Enabled' : 'Enable 2FA'}
              </button>
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <Lock className="w-5 h-5 text-gray-600" />
                <div>
                  <h3 className="font-medium text-gray-900">Change Password</h3>
                  <p className="text-sm text-gray-600">Update your password regularly for better security</p>
                </div>
              </div>
              <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                Change Password
              </button>
            </div>
          </div>
        </GlassCard>
      </div>

      {/* Sign Out */}
      <div className="text-center animate-fade-in">
        <button
          onClick={handleSignOut}
          className="w-full px-8 py-3 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-red-500/30 transition-all flex items-center justify-center space-x-2"
        >
          <LogOut className="w-5 h-5" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );
};

export default Settings;
