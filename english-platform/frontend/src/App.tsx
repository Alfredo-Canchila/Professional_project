import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './store/useAuthStore';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import Dashboard from './pages/Dashboard';
import ModulesPage from './pages/ModulesPage';
import LessonPage from './pages/LessonPage';
import BookingPage from './pages/BookingPage';
import TeacherDashboard from './pages/TeacherDashboard';
import TeacherAvailabilityPage from './pages/TeacherAvailabilityPage';
import ProfilePage from './pages/ProfilePage';
import NotFoundPage from './pages/NotFoundPage';
import OnboardingWizard from './pages/OnboardingWizard';
import LandingPage from './pages/LandingPage';
import ExamPage from './pages/ExamPage';

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const onboardingDone = localStorage.getItem('onboarding_complete');
  if (!isAuthenticated) return <Navigate to="/login" />;
  // Show onboarding for new users who haven't been through it
  if (!onboardingDone) {
    return <OnboardingWizard onComplete={() => { window.location.reload(); }} />;
  }
  return <>{children}</>;
};

function App() {
  const checkAuth = useAuthStore((state) => state.checkAuth);

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/" element={<LandingPage />} />
        <Route 
          path="/dashboard" 
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/modules" 
          element={
            <ProtectedRoute>
              <ModulesPage />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/lesson/:id" 
          element={
            <ProtectedRoute>
              <LessonPage />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/exam/:id" 
          element={
            <ProtectedRoute>
              <ExamPage />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/booking" 
          element={
            <ProtectedRoute>
              <BookingPage />
            </ProtectedRoute>
          } 
        />
        {/* Teacher Routes */}
        <Route 
          path="/teacher/dashboard" 
          element={
            <ProtectedRoute>
              <TeacherDashboard />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/teacher/availability" 
          element={
            <ProtectedRoute>
              <TeacherAvailabilityPage />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/profile" 
          element={
            <ProtectedRoute>
              <ProfilePage />
            </ProtectedRoute>
          } 
        />
        {/* Catch-all 404 */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
