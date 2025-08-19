import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import {
  User,
  Mail,
  Phone,
  MapPin,
  Briefcase,
  GraduationCap,
  Award,
  Globe,
  Github,
  Linkedin,
  ExternalLink,
  Plus,
  Trash2,
  Edit3,
  Save,
  X,
} from 'lucide-react';
import { Card } from '../../components/UI/Card';
import { Button } from '../../components/UI/Button';
import { useProfile } from '../../hooks/useProfile';
import toast from 'react-hot-toast';

const profileSchema = yup.object({
  name: yup.string().required('Name is required'),
  email: yup.string().email('Invalid email').required('Email is required'),
  phone: yup.string(),
  location: yup.string(),
  title: yup.string(),
  summary: yup.string(),
  linkedinUrl: yup.string().url('Invalid URL'),
  githubUrl: yup.string().url('Invalid URL'),
  portfolioUrl: yup.string().url('Invalid URL'),
});

export const Profile: React.FC = () => {
  const { profile, updateProfile, addExperience, updateExperience, deleteExperience } = useProfile();
  const [isEditing, setIsEditing] = useState(false);
  const [editingExperience, setEditingExperience] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: yupResolver(profileSchema),
    defaultValues: profile,
  });

  const onSubmit = (data: any) => {
    updateProfile(data);
    setIsEditing(false);
    toast.success('Profile updated successfully!');
  };

  const handleCancelEdit = () => {
    reset(profile);
    setIsEditing(false);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Profile</h1>
          <p className="text-gray-600 mt-1">Manage your professional information</p>
        </div>
        {!isEditing && (
          <Button onClick={() => setIsEditing(true)} className="flex items-center">
            <Edit3 className="w-4 h-4 mr-2" />
            Edit Profile
          </Button>
        )}
      </div>

      {/* Basic Information */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-gray-900">Basic Information</h2>
          {isEditing && (
            <div className="flex space-x-2">
              <Button variant="outline" size="sm" onClick={handleCancelEdit}>
                <X className="w-4 h-4 mr-1" />
                Cancel
              </Button>
              <Button size="sm" onClick={handleSubmit(onSubmit)}>
                <Save className="w-4 h-4 mr-1" />
                Save
              </Button>
            </div>
          )}
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="flex items-center space-x-6">
            <div className="w-20 h-20 bg-gradient-primary rounded-full flex items-center justify-center">
              <User className="w-8 h-8 text-white" />
            </div>
            {isEditing && (
              <Button variant="outline" size="sm">
                Change Photo
              </Button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Full Name *
              </label>
              {isEditing ? (
                <input
                  {...register('name')}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              ) : (
                <div className="flex items-center text-gray-900">
                  <User className="w-4 h-4 mr-2 text-gray-400" />
                  {profile.name}
                </div>
              )}
              {errors.name && (
                <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email *
              </label>
              {isEditing ? (
                <input
                  {...register('email')}
                  type="email"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              ) : (
                <div className="flex items-center text-gray-900">
                  <Mail className="w-4 h-4 mr-2 text-gray-400" />
                  {profile.email}
                </div>
              )}
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Phone
              </label>
              {isEditing ? (
                <input
                  {...register('phone')}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              ) : (
                <div className="flex items-center text-gray-900">
                  <Phone className="w-4 h-4 mr-2 text-gray-400" />
                  {profile.phone || 'Not provided'}
                </div>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Location
              </label>
              {isEditing ? (
                <input
                  {...register('location')}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              ) : (
                <div className="flex items-center text-gray-900">
                  <MapPin className="w-4 h-4 mr-2 text-gray-400" />
                  {profile.location || 'Not provided'}
                </div>
              )}
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Professional Title
              </label>
              {isEditing ? (
                <input
                  {...register('title')}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              ) : (
                <div className="flex items-center text-gray-900">
                  <Briefcase className="w-4 h-4 mr-2 text-gray-400" />
                  {profile.title || 'Not provided'}
                </div>
              )}
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Professional Summary
              </label>
              {isEditing ? (
                <textarea
                  {...register('summary')}
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              ) : (
                <p className="text-gray-900">
                  {profile.summary || 'No summary provided'}
                </p>
              )}
            </div>
          </div>
        </form>
      </Card>

      {/* Social Links */}
      <Card className="p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-6">Social Links</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              LinkedIn
            </label>
            {isEditing ? (
              <input
                {...register('linkedinUrl')}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="https://linkedin.com/in/username"
              />
            ) : (
              <div className="flex items-center">
                <Linkedin className="w-4 h-4 mr-2 text-blue-600" />
                {profile.linkedinUrl ? (
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary-600 hover:text-primary-700 flex items-center"
                  >
                    View Profile
                    <ExternalLink className="w-3 h-3 ml-1" />
                  </a>
                ) : (
                  <span className="text-gray-500">Not provided</span>
                )}
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              GitHub
            </label>
            {isEditing ? (
              <input
                {...register('githubUrl')}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="https://github.com/username"
              />
            ) : (
              <div className="flex items-center">
                <Github className="w-4 h-4 mr-2 text-gray-900" />
                {profile.githubUrl ? (
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary-600 hover:text-primary-700 flex items-center"
                  >
                    View Profile
                    <ExternalLink className="w-3 h-3 ml-1" />
                  </a>
                ) : (
                  <span className="text-gray-500">Not provided</span>
                )}
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Portfolio
            </label>
            {isEditing ? (
              <input
                {...register('portfolioUrl')}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="https://yourportfolio.com"
              />
            ) : (
              <div className="flex items-center">
                <Globe className="w-4 h-4 mr-2 text-green-600" />
                {profile.portfolioUrl ? (
                  <a
                    href={profile.portfolioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary-600 hover:text-primary-700 flex items-center"
                  >
                    View Portfolio
                    <ExternalLink className="w-3 h-3 ml-1" />
                  </a>
                ) : (
                  <span className="text-gray-500">Not provided</span>
                )}
              </div>
            )}
          </div>
        </div>
      </Card>

      {/* Work Experience */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-gray-900">Work Experience</h2>
          <Button variant="outline" size="sm">
            <Plus className="w-4 h-4 mr-1" />
            Add Experience
          </Button>
        </div>
        
        <div className="space-y-6">
          {profile.experience.map((exp) => (
            <div key={exp.id} className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">{exp.title}</h3>
                  <p className="text-primary-600 font-medium">{exp.company}</p>
                  <p className="text-sm text-gray-600 flex items-center mt-1">
                    <MapPin className="w-3 h-3 mr-1" />
                    {exp.location}
                  </p>
                  <p className="text-sm text-gray-500 mt-1">
                    {exp.startDate.toLocaleDateString()} - {exp.current ? 'Present' : exp.endDate?.toLocaleDateString()}
                  </p>
                  <p className="text-gray-700 mt-2">{exp.description}</p>
                  {exp.achievements.length > 0 && (
                    <ul className="list-disc list-inside text-sm text-gray-600 mt-2 space-y-1">
                      {exp.achievements.map((achievement, index) => (
                        <li key={index}>{achievement}</li>
                      ))}
                    </ul>
                  )}
                </div>
                <div className="flex space-x-2 ml-4">
                  <Button variant="ghost" size="sm">
                    <Edit3 className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Trash2 className="w-4 h-4 text-red-500" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Education */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-gray-900">Education</h2>
          <Button variant="outline" size="sm">
            <Plus className="w-4 h-4 mr-1" />
            Add Education
          </Button>
        </div>
        
        <div className="space-y-4">
          {profile.education.map((edu) => (
            <div key={edu.id} className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">{edu.degree}</h3>
                  <p className="text-primary-600 font-medium">{edu.institution}</p>
                  <p className="text-sm text-gray-600 flex items-center mt-1">
                    <MapPin className="w-3 h-3 mr-1" />
                    {edu.location}
                  </p>
                  <p className="text-sm text-gray-500 mt-1">
                    {edu.startDate.toLocaleDateString()} - {edu.endDate?.toLocaleDateString()}
                  </p>
                  {edu.gpa && (
                    <p className="text-sm text-gray-600 mt-1">GPA: {edu.gpa}</p>
                  )}
                  {edu.honors && edu.honors.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-2">
                      {edu.honors.map((honor, index) => (
                        <span key={index} className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs rounded-full">
                          {honor}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
                <div className="flex space-x-2 ml-4">
                  <Button variant="ghost" size="sm">
                    <Edit3 className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Trash2 className="w-4 h-4 text-red-500" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Skills */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-gray-900">Skills</h2>
          <Button variant="outline" size="sm">
            <Plus className="w-4 h-4 mr-1" />
            Add Skill
          </Button>
        </div>
        
        <div className="flex flex-wrap gap-2">
          {profile.skills.map((skill, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-medium flex items-center"
            >
              {skill}
              <button className="ml-2 text-primary-500 hover:text-primary-700">
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}
        </div>
      </Card>

      {/* Certifications */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-gray-900">Certifications</h2>
          <Button variant="outline" size="sm">
            <Plus className="w-4 h-4 mr-1" />
            Add Certification
          </Button>
        </div>
        
        <div className="space-y-4">
          {profile.certifications.map((cert) => (
            <div key={cert.id} className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center">
                    <Award className="w-5 h-5 text-yellow-500 mr-2" />
                    <h3 className="font-semibold text-gray-900">{cert.name}</h3>
                  </div>
                  <p className="text-primary-600 font-medium mt-1">{cert.issuer}</p>
                  <p className="text-sm text-gray-500 mt-1">
                    Issued: {cert.issueDate.toLocaleDateString()}
                    {cert.expiryDate && ` • Expires: ${cert.expiryDate.toLocaleDateString()}`}
                  </p>
                  {cert.credentialId && (
                    <p className="text-sm text-gray-600 mt-1">
                      Credential ID: {cert.credentialId}
                    </p>
                  )}
                  {cert.url && (
                    <a
                      href={cert.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary-600 hover:text-primary-700 text-sm flex items-center mt-2"
                    >
                      View Credential
                      <ExternalLink className="w-3 h-3 ml-1" />
                    </a>
                  )}
                </div>
                <div className="flex space-x-2 ml-4">
                  <Button variant="ghost" size="sm">
                    <Edit3 className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Trash2 className="w-4 h-4 text-red-500" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};