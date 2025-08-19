import { Navigate, Route, Routes } from 'react-router-dom';
import EmployerLayout from './components/Employer/EmployerLayout';
import { Layout } from './components/Layout/Layout';
import { Login } from './pages/Login/Login';
import MockInterview from './pages/MockInterview/MockInterview';
import { Signup } from './pages/Signup/Signup';

// Employee Pages
import { AIResume } from './pages/Employee/AIResume';
import { Analytics } from './pages/Employee/Analytics';
import { Dashboard } from './pages/Employee/Dashboard'; // Updated import
import { JobSearch } from './pages/Employee/JobSearch';
import { Profile } from './pages/Employee/Profile';
import { Settings } from './pages/Employee/Settings';

// Employer Pages
import { CompanyProfile } from './pages/Employer/CompanyProfile';
import { EmployerDashboard } from './pages/Employer/EmployerDashboard';
import GenerateJD from './pages/Employer/GenerateJD';
import QuestionGeneration from './pages/Employer/QuestionGeneration';
import ResumeScoring from './pages/Employer/ResumeScoring';
import EmployerSettings from './pages/Employer/Settings';

export default function App() {
    return (
        <div className="min-h-screen bg-white">
            <Routes>
                {/* Public Routes */}
                <Route path="/" element={<Login />} />
                <Route path="/signup" element={<Signup />} />

                {/* Employee Routes */}
                <Route path="/employee">
                    <Route
                        path="dashboard"
                        element={
                            <Layout>
                                <Dashboard /> {/* Updated component name */}
                            </Layout>
                        }
                    />
                    <Route
                        path="ai-resume"
                        element={
                            <Layout>
                                <AIResume />
                            </Layout>
                        }
                    />
                    <Route
                        path="job-search"
                        element={
                            <Layout>
                                <JobSearch />
                            </Layout>
                        }
                    />
                    <Route
                        path="profile"
                        element={
                            <Layout>
                                <Profile />
                            </Layout>
                        }
                    />
                    <Route
                        path="settings"
                        element={
                            <Layout>
                                <Settings />
                            </Layout>
                        }
                    />
                    <Route
                        path="analytics"
                        element={
                            <Layout>
                                <Analytics />
                            </Layout>
                        }
                    />
                    <Route
                        path="mock-interview"
                        element={
                            <Layout>
                                <MockInterview />
                            </Layout>
                        }
                    />
                </Route>

                {/* Employer Routes */}
                <Route path="/employer">
                    <Route
                        path="dashboard"
                        element={
                            <EmployerLayout>
                                <EmployerDashboard />
                            </EmployerLayout>
                        }
                    />
                    <Route
                        path="generate-jd"
                        element={
                            <EmployerLayout>
                                <GenerateJD />
                            </EmployerLayout>
                        }
                    />
                    <Route
                        path="resume-scoring"
                        element={
                            <EmployerLayout>
                                <ResumeScoring />
                            </EmployerLayout>
                        }
                    />
                    <Route
                        path="question-generation"
                        element={
                            <EmployerLayout>
                                <QuestionGeneration />
                            </EmployerLayout>
                        }
                    />
                    <Route
                        path="company-profile"
                        element={
                            <EmployerLayout>
                                <CompanyProfile />
                            </EmployerLayout>
                        }
                    />
                    <Route
                        path="settings"
                        element={
                            <EmployerLayout>
                                <EmployerSettings />
                            </EmployerLayout>
                        }
                    />
                </Route>

                {/* Fallback Route */}
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </div>
    );
}
