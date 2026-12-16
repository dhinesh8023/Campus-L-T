import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import { ThemeProvider } from './context/ThemeContext';

import { PublicLayout } from './layouts/PublicLayout';
import { StudentLayout } from './layouts/StudentLayout';
import { AdminLayout } from './layouts/AdminLayout';

import { LandingPage } from './pages/public/LandingPage';
import { AboutPage } from './pages/public/AboutPage';
import { HowItWorksPage } from './pages/public/HowItWorksPage';
import { LoginPage } from './pages/public/LoginPage';
import { RegisterPage } from './pages/public/RegisterPage';

import { StudentDashboard } from './pages/student/StudentDashboard';
import { BrowseItems } from './pages/student/BrowseItems';
import { ItemDetails } from './pages/student/ItemDetails';
import { ReportItem } from './pages/student/ReportItem';
import { MyReports } from './pages/student/MyReports';
import { MyClaims } from './pages/student/MyClaims';
import { NotificationsPage } from './pages/student/NotificationsPage';
import { StudentProfile } from './pages/student/StudentProfile';

import { AdminDashboard } from './pages/admin/AdminDashboard';
import { ManageStudents } from './pages/admin/ManageStudents';
import { ManageItems } from './pages/admin/ManageItems';
import { ManageClaims } from './pages/admin/ManageClaims';
import { ManageCategories } from './pages/admin/ManageCategories';
import { ManageLocations } from './pages/admin/ManageLocations';
import { ReportsAnalytics } from './pages/admin/ReportsAnalytics';
import { AdminProfile } from './pages/admin/AdminProfile';

function ProtectedRoute({ allowedRole, children }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (allowedRole && user.role !== allowedRole) {
    return <Navigate to={user.role === 'admin' ? '/admin/dashboard' : '/student/dashboard'} replace />;
  }
  return children;
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <ToastProvider>
          <BrowserRouter>
          <Routes>
            {/* Public Routes */}
            <Route element={<PublicLayout />}>
              <Route path="/" element={<LandingPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/how-it-works" element={<HowItWorksPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
            </Route>

            {/* Student Routes */}
            <Route
              path="/student"
              element={
                <ProtectedRoute allowedRole="student">
                  <StudentLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<Navigate to="dashboard" replace />} />
              <Route path="dashboard" element={<StudentDashboard />} />
              <Route path="browse" element={<BrowseItems />} />
              <Route path="items/:id" element={<ItemDetails />} />
              <Route path="report-lost" element={<ReportItem type="lost" />} />
              <Route path="report-found" element={<ReportItem type="found" />} />
              <Route path="my-reports" element={<MyReports />} />
              <Route path="my-claims" element={<MyClaims />} />
              <Route path="notifications" element={<NotificationsPage />} />
              <Route path="profile" element={<StudentProfile />} />
            </Route>

            {/* Admin Routes */}
            <Route
              path="/admin"
              element={
                <ProtectedRoute allowedRole="admin">
                  <AdminLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<Navigate to="dashboard" replace />} />
              <Route path="dashboard" element={<AdminDashboard />} />
              <Route path="students" element={<ManageStudents />} />
              <Route path="lost-items" element={<ManageItems type="lost" />} />
              <Route path="found-items" element={<ManageItems type="found" />} />
              <Route path="claims" element={<ManageClaims />} />
              <Route path="categories" element={<ManageCategories />} />
              <Route path="locations" element={<ManageLocations />} />
              <Route path="analytics" element={<ReportsAnalytics />} />
              <Route path="profile" element={<AdminProfile />} />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          </BrowserRouter>
        </ToastProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
