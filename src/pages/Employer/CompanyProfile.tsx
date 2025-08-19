import React, { useState } from "react";
import {
  Building,
  Upload,
  Globe,
  Mail,
  Phone,
  MapPin,
  FileText,
  Save,
} from "lucide-react";

export const CompanyProfile: React.FC = () => {
  const [logo, setLogo] = useState<string | null>(null);
  const [document, setDocument] = useState<File | null>(null);
  const [companyInfo, setCompanyInfo] = useState({
    name: "TechCorp Solutions",
    industry: "Technology",
    phone: "+1 (555) 123-4567",
    email: "contact@techcorp.com",
    website: "https://techcorp.com",
    address: "123 Innovation Drive, San Francisco, CA 94016",
    description:
      "A leading technology company focused on innovative software solutions and digital transformation.",
  });

  const handleInputChange = (field: string, value: string) => {
    setCompanyInfo((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      const file = e.target.files[0];
      setLogo(URL.createObjectURL(file));
    }
  };

  const handleDocumentUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setDocument(e.target.files[0]);
    }
  };

  const handleSave = () => {
    console.log("Saving company profile:", { logo, document, companyInfo });
    alert("Company Profile Saved!");
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      {/* Page Header */}
      <div className="text-center">
        <h1 className="text-2xl font-bold text-gray-900">Company Profile</h1>
        <p className="text-gray-500">
          Manage your company information and branding
        </p>
      </div>

      {/* Logo Upload */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h2 className="text-lg font-semibold mb-4">Company Logo</h2>
        <div className="flex items-center gap-6">
          <div className="w-20 h-20 bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden">
            {logo ? (
              <img
                src={logo}
                alt="Company Logo"
                className="w-full h-full object-cover"
              />
            ) : (
              <Building className="w-10 h-10 text-purple-600" />
            )}
          </div>
          <div className="space-y-2">
            <label className="block text-sm text-gray-500">
              Upload in PNG or JPG format
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={handleLogoUpload}
              className="hidden"
              id="logoUpload"
            />
            <label
              htmlFor="logoUpload"
              className="cursor-pointer inline-flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
            >
              <Upload className="w-4 h-4" />
              Change Logo
            </label>
          </div>
        </div>
      </div>

      {/* Company Information */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h2 className="text-lg font-semibold mb-4">Company Information</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div className="flex items-center gap-2">
            <strong>Company Name:</strong> {companyInfo.name}
          </div>
          <div className="flex items-center gap-2">
            <strong>Industry:</strong> {companyInfo.industry}
          </div>
          <div className="flex items-center gap-2">
            <Phone className="w-4 h-4 text-gray-500" /> {companyInfo.phone}
          </div>
          <div className="flex items-center gap-2">
            <Mail className="w-4 h-4 text-gray-500" /> {companyInfo.email}
          </div>
          <div className="flex items-center gap-2">
            <Globe className="w-4 h-4 text-gray-500" />
            <a
              href={companyInfo.website}
              target="_blank"
              rel="noopener noreferrer"
              className="text-purple-600 hover:underline"
            >
              {companyInfo.website}
            </a>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-gray-500" /> {companyInfo.address}
          </div>
        </div>
        <div className="mt-4">
          <strong>Company Description:</strong>
          <p className="text-gray-600 mt-1">{companyInfo.description}</p>
        </div>
      </div>

      {/* Profile Document Upload */}
      <div className="bg-white rounded-xl shadow-sm p-6 text-center">
        <h2 className="text-lg font-semibold mb-2">Company Profile Document</h2>
        <p className="text-sm text-gray-500 mb-4">
          Drag and drop your company profile document here, or click to browse.
          Accepted formats: PDF, DOCX (Max size: 10MB)
        </p>
        <input
          type="file"
          accept=".pdf,.doc,.docx"
          onChange={handleDocumentUpload}
          className="hidden"
          id="docUpload"
        />
        <label
          htmlFor="docUpload"
          className="cursor-pointer inline-flex items-center gap-2 px-4 py-2 border border-purple-600 text-purple-600 rounded-lg hover:bg-purple-50 transition-colors"
        >
          <FileText className="w-4 h-4" />
          {document ? document.name : "Choose File"}
        </label>
      </div>

      {/* Save Button */}
      <div className="flex justify-end">
        <button
          onClick={handleSave}
          className="flex items-center gap-2 px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
        >
          <Save className="w-4 h-4" />
          Save Company Profile
        </button>
      </div>
    </div>
  );
};
