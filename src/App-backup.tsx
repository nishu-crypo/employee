// Backup of original App.tsx
import { Routes, Route, Navigate } from "react-router-dom";
import { Layout } from "./components/Layout/Layout";
import MockInterview from "./pages/MockInterview/MockInterview";
import { Login } from "./pages/Login/Login";
import { Signup } from "./pages/Signup/Signup";
import Employerlayout from "./components/Employer/EmployerLayout";

// Employee Pages
import { EmployeeDashboard } from "./pages/Employee/Dashboard";
import { AIResume } from "./pages/Employee/AIResume";
import { JobSearch } from "./pages/Employee/JobSearch";
import { Profile } from "./pages/Employee/Profile";
import { Analytics } from "./pages/Employee/Analytics";
import { Settings } from "./pages/Employee/Settings";

// Employer Pages
import { EmployerDashboard } from "./pages/Employer/EmployerDashboard";
import GenerateJD from "./pages/Employer/GenerateJD";
import ResumeScoring from "./pages/Employer/ResumeScoring";
import QuestionGeneration from "./pages/Employer/QuestionGeneration";
import { CompanyProfile } from "./pages/Employer/CompanyProfile";
import EmployerSettings from "./pages/Employer/Settings";

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Employee Routes */}
        <Route
          path="/employee/dashboard"
          element={
            <Layout>
              <EmployeeDashboard />
            </Layout>
          }
        />
        <Route
          path="/ai-resume"
          element={
            <Layout>
              <AIResume />
            </Layout>
          }
        />
        <Route
          path="/job-search"
          element={
            <Layout>
              <JobSearch />
            </Layout>
          }
        />
        <Route
          path="/profile"
          element={
            <Layout>
              <Profile />
            </Layout>
          }
        />
        <Route
          path="/settings"
          element={
            <Layout>
              <Settings />
            </Layout>
          }
        />
        <Route
          path="/analytics"
          element={
            <Layout>
              <Analytics />
            </Layout>
          }
        />
        <Route
          path="/mock-interview"
          element={
            <Layout>
              <MockInterview />
            </Layout>
          }
        />

        {/* Employer Routes */}
        <Route
          path="/employer/dashboard"
          element={
            <Employerlayout>
              <EmployerDashboard />
            </Employerlayout>
          }
        />
        <Route
          path="/generate-jd"
          element={
            <Employerlayout>
              <GenerateJD />
            </Employerlayout>
          }
        />
        <Route
          path="/resume-scoring"
          element={
            <Employerlayout>
              <ResumeScoring />
            </Employerlayout>
          }
        />
        <Route
          path="/question-generation"
          element={
            <Employerlayout>
              <QuestionGeneration />
            </Employerlayout>
          }
        />
        <Route
          path="/company-profile"
          element={
            <Employerlayout>
              <CompanyProfile />
            </Employerlayout>
          }
        />
        <Route
          path="/employer/settings"
          element={
            <Employerlayout>
              <EmployerSettings />
            </Employerlayout>
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}